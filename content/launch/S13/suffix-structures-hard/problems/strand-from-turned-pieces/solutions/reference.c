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

/* run[i]: the longest stretch of t from i that, read backwards, occurs in s. */
static int* runs(const char* s, int n, const char* t, int m) {
    Sam a = build_sam(s, n);
    int* run = malloc(m * sizeof(int));
    int v = 0, size = 0;
    for (int i = m - 1; i >= 0; i--) {
        int c = t[i] - 'a';
        while (v && !a.nxt[v][c]) {
            v = a.link[v];
            size = a.len[v];
        }
        if (a.nxt[v][c]) {
            v = a.nxt[v][c];
            size++;
        }
        run[i] = size;
    }
    free_sam(&a);
    return run;
}

/* Return the number of parts of t with cost exactly k. */
long long exact_pieces(int n, const char* s, int m, const char* t, int k) {
    char* back = malloc(n);
    for (int i = 0; i < n; i++) back[i] = s[n - 1 - i];
    int *turned = runs(s, n, t, m), *straight = runs(back, n, t, m);
    int* far = malloc((m + 1) * sizeof(int));
    int* at = malloc((m + 1) * sizeof(int));
    int* step = malloc((m + 1) * sizeof(int));
    int* twice = malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= m; i++) {
        at[i] = far[i] = i;
        if (i < m) far[i] += turned[i] > straight[i] ? turned[i] : straight[i];
        step[i] = far[i];
    }
    for (int left = k - 1; left; left >>= 1) {
        if (left & 1)
            for (int i = 0; i <= m; i++) at[i] = step[at[i]];
        for (int i = 0; i <= m; i++) twice[i] = step[step[i]];
        int* spare = step;
        step = twice;
        twice = spare;
    }
    long long total = 0;
    for (int i = 0; i < m; i++) total += far[at[i]] - at[i];
    free(back), free(turned), free(straight), free(far), free(at), free(step), free(twice);
    return total;
}

int main(void) {
    static char s[100005], t[100005];
    int n, m, k;
    if (scanf("%d %d %d %100004s %100004s", &n, &m, &k, s, t) != 5) return 0;
    printf("%lld\n", exact_pieces(n, s, m, t, k));
    return 0;
}
