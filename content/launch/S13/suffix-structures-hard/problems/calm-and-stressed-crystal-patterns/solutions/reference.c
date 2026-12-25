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

/* Return the number of patterns with a calm and a stressed occurrence. */
long long two_faced(int n, const char* s, const int* w, long long limit) {
    int* calm = malloc(n * sizeof(int));
    long long total = 0, answer = 0;
    int start = 0;
    for (int end = 0; end < n; end++) {
        total += w[end];
        while (total > limit) total -= w[start++];
        calm[end] = end - start + 1;
    }
    Sam a = build_sam(s, n);
    int* low = malloc(a.states * sizeof(int));
    int* high = malloc(a.states * sizeof(int));
    for (int v = 0; v < a.states; v++) low[v] = n + 1, high[v] = -1;
    for (int end = 0; end < n; end++) low[a.ends[end]] = high[a.ends[end]] = calm[end];
    for (int i = a.states - 1; i > 0; i--) {
        int v = a.order[i], up = a.link[v];
        int top = a.len[v] < high[v] ? a.len[v] : high[v];
        int bottom = a.len[up] > low[v] ? a.len[up] : low[v];
        if (top > bottom) answer += top - bottom;
        if (low[v] < low[up]) low[up] = low[v];
        if (high[v] > high[up]) high[up] = high[v];
    }
    free(calm);
    free(low);
    free(high);
    free_sam(&a);
    return answer;
}

int main(void) {
    int n;
    long long limit;
    static char s[100005];
    static int w[100005];
    if (scanf("%d %lld %100004s", &n, &limit, s) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", two_faced(n, s, w, limit));
    return 0;
}
