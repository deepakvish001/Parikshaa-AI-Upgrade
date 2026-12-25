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

/* Seed i is l[i]..r[i], counted from 1. Write its final length and the number of blocks. */
void grow_seeds(int n, const char* s, int q, const int* l, const int* r, int* size, long long* blocks) {
    Sam a = build_sam(s, n);
    int m = a.states;
    int* places = calloc(m, sizeof(int));
    int* last = calloc(m, sizeof(int));
    long long* members = calloc(m, sizeof(long long));
    for (int i = 0; i < n; i++) places[a.ends[i]] = 1;
    for (int i = m - 1; i > 0; i--) places[a.link[a.order[i]]] += places[a.order[i]];
    for (int i = m - 1; i > 0; i--) {
        int v = a.order[i];
        last[v] = v;
        for (int c = 0; c < 26; c++) {
            int w = a.nxt[v][c];
            if (w && places[w] == places[v]) last[v] = last[w];
        }
        members[last[v]] += a.len[v] - a.len[a.link[v]];
    }
    a.link[0] = 0;
    int* lift[17];
    lift[0] = a.link;
    for (int k = 1; k < 17; k++) {
        lift[k] = malloc(m * sizeof(int));
        for (int v = 0; v < m; v++) lift[k][v] = lift[k - 1][lift[k - 1][v]];
    }
    for (int i = 0; i < q; i++) {
        int v = a.ends[r[i] - 1];
        for (int k = 16; k >= 0; k--)
            if (a.len[lift[k][v]] >= r[i] - l[i] + 1) v = lift[k][v];
        size[i] = a.len[last[v]];
        blocks[i] = members[last[v]];
    }
    for (int k = 1; k < 17; k++) free(lift[k]);
    free(places), free(last), free(members);
    free_sam(&a);
}

int main(void) {
    static char s[100005];
    static int l[40005], r[40005], size[40005];
    static long long blocks[40005];
    int n, q;
    if (scanf("%d %d %100004s", &n, &q, s) != 3) return 0;
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    grow_seeds(n, s, q, l, r, size, blocks);
    for (int i = 0; i < q; i++) printf("%d %lld\n", size[i], blocks[i]);
    return 0;
}
