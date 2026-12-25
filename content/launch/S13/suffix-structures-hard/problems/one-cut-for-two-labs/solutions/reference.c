#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
   in one common order; place[i] is the place of the prefix that ends at bead i. */
typedef struct {
    int states;
    int (*nxt)[26];
    int *len, *link, *weight, *start, *place;
} Sam;

static Sam build_sam(const char* s, int n) {
    Sam a;
    int last = 0;
    a.states = 1;
    a.nxt = calloc(2 * n + 2, sizeof(*a.nxt));
    a.len = calloc(2 * n + 2, sizeof(int));
    a.link = calloc(2 * n + 2, sizeof(int));
    a.weight = calloc(2 * n + 2, sizeof(int));
    a.start = calloc(2 * n + 2, sizeof(int));
    a.place = calloc(n + 1, sizeof(int));
    a.link[0] = -1;
    int *ends = calloc(n + 1, sizeof(int)), *from = calloc(n + 2, sizeof(int));
    int *order = calloc(2 * n + 2, sizeof(int)), *unused = calloc(2 * n + 2, sizeof(int));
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
        ends[i] = cur;
        last = cur;
    }
    for (int v = 0; v < a.states; v++) from[a.len[v] + 1]++;
    for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
    for (int v = 0; v < a.states; v++) order[from[a.len[v]]++] = v;
    for (int i = 0; i < n; i++) a.weight[ends[i]] = unused[ends[i]] = 1;
    for (int i = a.states - 1; i > 0; i--) a.weight[a.link[order[i]]] += a.weight[order[i]];
    for (int i = 1; i < a.states; i++) {
        int v = order[i], up = a.link[v];
        a.start[v] = unused[up];
        unused[up] += a.weight[v];
        unused[v] += a.start[v];
    }
    for (int i = 0; i < n; i++) a.place[i] = a.start[ends[i]];
    free(ends), free(from), free(order), free(unused);
    return a;
}

static void free_sam(Sam* a) {
    free(a->nxt), free(a->len), free(a->link), free(a->weight), free(a->start), free(a->place);
}

static int beads, top2 = 1, line[100005], tree[100005];

static void change(int from, int to, int by) {
    for (int k = from; k < to; k++)
        for (int i = line[k] + 1; i <= beads; i += i & -i) tree[i] += by;
}

static int kth(int k) {
    int at = 0;
    for (int step = top2; step; step /= 2) {
        if (at + step <= beads && tree[at + step] < k) {
            at += step;
            k -= tree[at];
        }
    }
    return at;
}

/* How many pairs, without the outer one, are at least `need` apart? */
static int inner_pairs(int many, int need) {
    int lo = 1, hi = (many + 1) / 2;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (kth(many - mid + 1) - kth(mid) >= need) lo = mid;
        else hi = mid - 1;
    }
    return lo - 1;
}

/* Return the number of different fair patterns. */
long long fair_patterns(int n, const char* s) {
    Sam a = build_sam(s, n);
    int m = a.states;
    int *heavy = calloc(m, sizeof(int)), *path = calloc(m, sizeof(int));
    beads = n;
    for (int i = 0; i < n; i++) line[a.place[i]] = i;
    for (int v = 1; v < m; v++) {
        int up = a.link[v];
        if (!heavy[up] || a.weight[v] > a.weight[heavy[up]]) heavy[up] = v;
    }
    while (top2 * 2 <= n) top2 *= 2;
    long long answer = 0;
    for (int top = 1; top < m; top++) {
        if (a.weight[top] == 1 || (a.link[top] && heavy[a.link[top]] == top)) continue;
        int steps = 0;
        for (int v = top; v; v = heavy[v]) path[steps++] = v;
        while (steps) {
            int v = path[--steps], down = heavy[v], from = a.start[v], to = from + a.weight[v];
            if (down) {
                change(from, a.start[down], 1);
                from = a.start[down] + a.weight[down];
            }
            change(from, to, 1);
            int many = a.weight[v];
            if (many == 1) continue;
            int low = a.len[a.link[v]], high = a.len[v], reach = kth(many) - kth(1);
            if (reach > high) reach = high;
            if (reach > low) answer += reach - low;
            answer -= inner_pairs(many, low) - inner_pairs(many, high);
        }
        change(a.start[top], a.start[top] + a.weight[top], -1);
    }
    free(heavy), free(path);
    free_sam(&a);
    return answer;
}

int main(void) {
    static char s[100005];
    int n;
    if (scanf("%d %100004s", &n, s) != 2) return 0;
    printf("%lld\n", fair_patterns(n, s));
    return 0;
}
