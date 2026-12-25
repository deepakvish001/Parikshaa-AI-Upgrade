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

static int width = 1;
static int tree[1 << 18]; /* tree[width + p]: the gap from end p to the next end */

static void set_gap(int p, int gap) {
    int i = p + width;
    tree[i] = gap;
    for (i /= 2; i; i /= 2) {
        int best = tree[2 * i] > tree[2 * i + 1] ? tree[2 * i] : tree[2 * i + 1];
        if (tree[i] == best) break;
        tree[i] = best;
    }
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Return the number of different tidy patterns. */
long long one_stain(int n, const char* s) {
    Sam a = build_sam(s, n);
    int m = a.states;
    int *weight = calloc(m, sizeof(int)), *start = calloc(m, sizeof(int)), *heavy = calloc(m, sizeof(int));
    int *unused = calloc(m, sizeof(int)), *line = calloc(n, sizeof(int)), *places = calloc(n, sizeof(int));
    int *before = calloc(n, sizeof(int)), *after = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) weight[a.ends[i]] = unused[a.ends[i]] = 1;
    for (int i = m - 1; i > 0; i--) weight[a.link[a.order[i]]] += weight[a.order[i]];
    for (int i = 1; i < m; i++) {
        int v = a.order[i], up = a.link[v];
        start[v] = unused[up];
        unused[up] += weight[v];
        unused[v] += start[v];
        if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
    }
    for (int i = 0; i < n; i++) line[start[a.ends[i]]] = i;
    while (width < n) width *= 2;
    long long answer = 0;
    for (int i = 1; i < m; i++) {
        int top = a.order[i], many = weight[top];
        if (a.link[top] && heavy[a.link[top]] == top) continue;
        memcpy(places, line + start[top], many * sizeof(int));
        if (many > 1) qsort(places, many, sizeof(int), by_value);
        for (int k = 0; k < many; k++) {
            before[places[k]] = k ? places[k - 1] : -1;
            after[places[k]] = k + 1 < many ? places[k + 1] : -1;
            if (k + 1 < many) set_gap(places[k], places[k + 1] - places[k]);
        }
        for (int v = top; v;) {
            int shortest = a.len[a.link[v]] + 1, down = heavy[v], stop = start[v] + weight[v];
            if (tree[1] > shortest) shortest = tree[1];
            if (a.len[v] >= shortest) answer += a.len[v] - shortest + 1;
            for (int k = start[v]; k < stop; k++) {
                if (down && k == start[down]) k += weight[down];
                if (k >= stop) break;
                int p = line[k], l = before[p], r = after[p];
                if (l >= 0) {
                    after[l] = r;
                    set_gap(l, r >= 0 ? r - l : 0);
                }
                if (r >= 0) {
                    before[r] = l;
                    set_gap(p, 0);
                }
            }
            v = down;
        }
    }
    free(weight), free(start), free(heavy), free(unused), free(line), free(places), free(before), free(after);
    free_sam(&a);
    return answer;
}

int main(void) {
    static char s[100005];
    int n;
    if (scanf("%d %100004s", &n, s) != 2) return 0;
    printf("%lld\n", one_stain(n, s));
    return 0;
}
