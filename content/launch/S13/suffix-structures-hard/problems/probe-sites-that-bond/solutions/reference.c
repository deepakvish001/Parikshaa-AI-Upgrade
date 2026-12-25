#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length. */
typedef struct {
    int states;
    int (*nxt)[26];
    int *len, *link, *ends, *order;
} Sam;

static Sam build_sam(const char* s, int n) {
    Sam a;
    int last = 0;
    a.states = 1;
    a.nxt = calloc(2 * n + 2, sizeof(*a.nxt));
    a.len = calloc(2 * n + 2, sizeof(int));
    a.link = calloc(2 * n + 2, sizeof(int));
    a.order = calloc(2 * n + 2, sizeof(int));
    a.ends = calloc(n + 1, sizeof(int));
    a.link[0] = -1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = a.states++, p = last;
        a.len[cur] = i + 1;
        while (p >= 0 && !a.nxt[p][c]) {
            a.nxt[p][c] = cur;
            p = a.link[p];
        }
        if (p >= 0) {
            int q = a.nxt[p][c];
            if (a.len[q] == a.len[p] + 1) {
                a.link[cur] = q;
            } else {
                int clone = a.states++;
                a.len[clone] = a.len[p] + 1;
                a.link[clone] = a.link[q];
                memcpy(a.nxt[clone], a.nxt[q], sizeof(a.nxt[q]));
                while (p >= 0 && a.nxt[p][c] == q) {
                    a.nxt[p][c] = clone;
                    p = a.link[p];
                }
                a.link[q] = a.link[cur] = clone;
            }
        }
        a.ends[i] = cur;
        last = cur;
    }
    int* start = calloc(n + 2, sizeof(int));
    for (int v = 0; v < a.states; v++) start[a.len[v] + 1]++;
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int v = 0; v < a.states; v++) a.order[start[a.len[v]]++] = v;
    free(start);
    return a;
}

static void free_sam(Sam* a) {
    free(a->nxt);
    free(a->len);
    free(a->link);
    free(a->ends);
    free(a->order);
}

static int tree[100005], stored[100005], held;

static void add(int n, int x, int delta) {
    for (; x <= n; x += x & -x) tree[x] += delta;
}

/* Count the pairs of the new lengths with the stored ones, then store the new lengths. */
static long long join(int n, const int* line, int many, int depth) {
    long long pairs = 0;
    for (int i = 0; i < many; i++)
        for (int at = depth > line[i] ? depth - line[i] : 0; at; at &= at - 1) pairs += tree[at];
    for (int i = 0; i < many; i++) {
        if (line[i] < depth) {
            add(n, line[i], 1);
            stored[held++] = line[i];
        }
    }
    return pairs;
}

/* a[i] is the probe length of the site at s[i]. Return the number of pairs. */
long long bonding_pairs(int n, const char* s, const int* a) {
    char* back = malloc(n);
    for (int i = 0; i < n; i++) back[i] = s[n - 1 - i];
    Sam sam = build_sam(back, n);
    int m = sam.states;
    int *probe = calloc(m, sizeof(int)), *weight = calloc(m, sizeof(int)), *heavy = calloc(m, sizeof(int));
    int *start = calloc(m, sizeof(int)), *unused = calloc(m, sizeof(int)), *line = calloc(n, sizeof(int));
    int *head = calloc(m, sizeof(int)), *sib = calloc(m, sizeof(int)), *path = calloc(m, sizeof(int));
    for (int j = 0; j < n; j++) {
        probe[sam.ends[j]] = a[n - 1 - j];
        weight[sam.ends[j]] = unused[sam.ends[j]] = 1;
    }
    for (int i = m - 1; i > 0; i--) weight[sam.link[sam.order[i]]] += weight[sam.order[i]];
    for (int i = 1; i < m; i++) {
        int v = sam.order[i], up = sam.link[v];
        sib[v] = head[up];
        head[up] = v;
        if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
        start[v] = unused[up];
        unused[up] += weight[v];
        unused[v] += start[v];
        if (probe[v]) line[start[v]] = probe[v];
    }
    long long pairs = 0;
    for (int i = 1; i < m; i++) {
        int top = sam.order[i], size = 0;
        if (sam.link[top] && heavy[sam.link[top]] == top) continue;
        for (int v = top; v; v = heavy[v]) path[size++] = v;
        held = 0;
        while (size > 0) {
            int v = path[--size], depth = sam.len[v];
            if (probe[v]) pairs += join(n, &probe[v], 1, depth);
            for (int c = head[v]; c; c = sib[c])
                if (c != heavy[v]) pairs += join(n, line + start[c], weight[c], depth);
        }
        for (int k = 0; k < held; k++) add(n, stored[k], -1);
    }
    free(back), free(probe), free(weight), free(heavy), free(start), free(unused);
    free(line), free(head), free(sib), free(path);
    free_sam(&sam);
    return pairs;
}

int main(void) {
    static char s[100005];
    static int a[100005];
    int n;
    if (scanf("%d %100004s", &n, s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", bonding_pairs(n, s, a));
    return 0;
}
