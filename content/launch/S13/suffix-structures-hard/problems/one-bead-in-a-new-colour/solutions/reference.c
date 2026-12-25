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

/* Return the bead, counted from 1, and write its variety. */
int best_bead(int n, const char* s, long long* variety) {
    Sam sam = build_sam(s, n);
    int m = sam.states;
    int* first = malloc(m * sizeof(int));
    int* last = malloc(m * sizeof(int));
    long long* opens = calloc(n + 2, sizeof(long long));
    long long* closes = calloc(n + 2, sizeof(long long));
    for (int v = 0; v < m; v++) first[v] = n, last[v] = -1;
    for (int i = 0; i < n; i++) first[sam.ends[i]] = last[sam.ends[i]] = i;
    long long distinct = 0, opened = 0, lost = 0;
    for (int i = m - 1; i > 0; i--) {
        int v = sam.order[i], up = sam.link[v], a = first[v], b = last[v], size = sam.len[v];
        distinct += size - sam.len[up];
        int small = sam.len[up] > b - a ? sam.len[up] : b - a;
        if (small < size) {
            /* lengths small + 1 .. size are lost for the beads b - l + 1 .. a */
            opens[b - size + 1]++;
            opens[b - small + 1]--;
            closes[a + 1] += size - small;
        }
        if (a < first[up]) first[up] = a;
        if (b > last[up]) last[up] = b;
    }
    int bead = 0;
    *variety = 0;
    for (int i = 0; i < n; i++) {
        opened += opens[i];
        lost += opened - closes[i];
        long long total = distinct - lost + (long long)(i + 1) * (n - i);
        if (total > *variety) {
            bead = i + 1;
            *variety = total;
        }
    }
    free(first), free(last), free(opens), free(closes);
    free_sam(&sam);
    return bead;
}

int main(void) {
    static char s[100005];
    int n;
    if (scanf("%d %100004s", &n, s) != 2) return 0;
    long long variety;
    int bead = best_bead(n, s, &variety);
    printf("%d %lld\n", bead, variety);
    return 0;
}
