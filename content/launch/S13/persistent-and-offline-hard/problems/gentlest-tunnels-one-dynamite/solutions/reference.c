#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, w;
} Tunnel;
/* node 0 is the empty tree; mark is the sum of the fingerprints of all numbers below a node */
typedef struct {
    int left, right, many;
    unsigned long long mark;
} Node;
static Node* tree;
static int used = 1, levels = 0;

static int by_start(const void* a, const void* b) { return ((const Tunnel*)a)->u - ((const Tunnel*)b)->u; }

static int by_value(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

/* a well mixed 64-bit number for each i */
static unsigned long long mixed(unsigned long long i) {
    i = (i + 1) * 0x9E3779B97F4A7C15ULL;
    i = (i ^ (i >> 30)) * 0xBF58476D1CE4E5B9ULL;
    i = (i ^ (i >> 27)) * 0x94D049BB133111EBULL;
    return i ^ (i >> 31);
}

static int insert(int root, int spot) {
    int first = used;
    unsigned long long plus = mixed(spot);
    for (int bit = levels; bit >= 0; bit--) {
        Node now = tree[root];
        now.many++;
        now.mark += plus;
        if (bit > 0) {
            if (spot >> (bit - 1) & 1) {
                root = now.right;
                now.right = used + 1;
            } else {
                root = now.left;
                now.left = used + 1;
            }
        }
        tree[used++] = now;
    }
    return first;
}

static int better(int a, int b) {
    if (b < 0) return 1;
    if (tree[a].mark == tree[b].mark) return 0;
    for (int s = 0; s < levels; s++) {
        int c = tree[a].right, d = tree[b].right;
        if (tree[c].mark == tree[d].mark) {
            a = tree[a].left;
            b = tree[b].left;
        } else {
            a = c;
            b = d;
        }
    }
    return tree[a].many < tree[b].many;
}

/* questions[j] = {c, k}. Writes the q answers into answer. */
void kth_hardest(int n, int m, const Tunnel* tunnels, int q, const int (*questions)[2], int* answer) {
    int *all = malloc(m * sizeof(int)), kinds = 0;
    for (int i = 0; i < m; i++) all[i] = tunnels[i].w;
    qsort(all, m, sizeof(int), by_value);
    for (int i = 0; i < m; i++) {
        if (kinds == 0 || all[i] != all[kinds - 1]) all[kinds++] = all[i];
    }
    while (1 << levels < kinds) levels++;
    tree = malloc((2 * (size_t)(m + 1) * (levels + 1) + 2) * sizeof(Node));
    tree[0] = (Node){0, 0, 0, 0};
    /* best[0]: the dynamite is still there; best[1]: at most one tunnel is blasted */
    int* best[2];
    for (int s = 0; s < 2; s++) {
        best[s] = malloc((n + 1) * sizeof(int));
        for (int i = 0; i <= n; i++) best[s][i] = i == 1 ? 0 : -1;
    }
    Tunnel* line = malloc(m * sizeof(Tunnel));
    memcpy(line, tunnels, m * sizeof(Tunnel));
    qsort(line, m, sizeof(Tunnel), by_start);
    for (int i = 0; i < m; i++) {
        int u = line[i].u, v = line[i].v;
        if (best[0][u] < 0) continue;
        int spot = (int*)bsearch(&line[i].w, all, kinds, sizeof(int), by_value) - all;
        if (better(best[0][u], best[1][v])) best[1][v] = best[0][u];
        for (int s = 0; s < 2; s++) {
            int before = used, now = insert(best[s][u], spot);
            if (better(now, best[s][v])) best[s][v] = now;
            else used = before;
        }
    }
    for (int j = 0; j < q; j++) {
        int at = best[1][questions[j][0]], k = questions[j][1], spot = 0;
        if (at < 0 || tree[at].many < k) {
            answer[j] = at < 0 ? -1 : 0;
            continue;
        }
        for (int s = 0; s < levels; s++) {
            int hard = tree[tree[at].right].many;
            if (k <= hard) {
                at = tree[at].right;
                spot = 2 * spot + 1;
            } else {
                k -= hard;
                at = tree[at].left;
                spot = 2 * spot;
            }
        }
        answer[j] = all[spot];
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    Tunnel* tunnels = malloc(m * sizeof(Tunnel));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &tunnels[i].u, &tunnels[i].v, &tunnels[i].w);
    int (*questions)[2] = malloc(q * sizeof(*questions));
    for (int j = 0; j < q; j++) scanf("%d %d", &questions[j][0], &questions[j][1]);
    int* answer = malloc(q * sizeof(int));
    kth_hardest(n, m, tunnels, q, (const int (*)[2])questions, answer);
    for (int j = 0; j < q; j++) printf("%d\n", answer[j]);
    return 0;
}
