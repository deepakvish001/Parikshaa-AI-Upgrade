#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common2(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
/* s: the recording (n letters); ks: q rhythms. Write one count for each to out. */
void rhythm_counts(const char* s, int n, const int* ks, int q, long long* out) {
    int cap = 2 * n + 2, size = 1, last = 0;
    int (*nxt)[26] = calloc(cap, sizeof *nxt);
    int* link = calloc(cap, sizeof(int));
    int* length = calloc(cap, sizeof(int));
    int* place = malloc(cap * sizeof(int));
    int* common = calloc(cap, sizeof(int));
    int* times = calloc(cap, sizeof(int));
    for (int i = 0; i < cap; i++) place[i] = -1;
    link[0] = -1;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = size++, p = last;
        length[cur] = length[last] + 1;
        place[cur] = i;
        times[cur] = 1;
        while (p >= 0 && !nxt[p][c]) {
            nxt[p][c] = cur;
            p = link[p];
        }
        if (p >= 0) {
            int x = nxt[p][c];
            if (length[x] == length[p] + 1) {
                link[cur] = x;
            } else {
                int y = size++;
                length[y] = length[p] + 1;
                memcpy(nxt[y], nxt[x], sizeof *nxt);
                link[y] = link[x];
                while (p >= 0 && nxt[p][c] == x) {
                    nxt[p][c] = y;
                    p = link[p];
                }
                link[x] = y;
                link[cur] = y;
            }
        }
        last = cur;
    }
    int* start = calloc(n + 2, sizeof(int));
    int* order = malloc(size * sizeof(int));
    for (int v = 0; v < size; v++) start[length[v]]++;
    for (int i = 1; i <= n; i++) start[i] += start[i - 1];
    for (int v = 0; v < size; v++) order[--start[length[v]]] = v;
    long long* total = calloc(n + 1, sizeof(long long));
    long long* memo = malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) memo[i] = -1;
    for (int at = size - 1; at > 0; at--) {
        int v = order[at], up = link[v];
        if (times[v] > 1) total[common[v]] += length[v] - length[up];
        if (up) {
            if (place[up] < 0) {
                place[up] = place[v];
                common[up] = common[v];
            } else {
                common[up] = common2(common2(common[up], common[v]), abs(place[up] - place[v]));
            }
            times[up] += times[v];
        }
    }
    for (int j = 0; j < q; j++) {
        int k = ks[j];
        out[j] = 0;
        if (k > n) continue;
        if (memo[k] < 0) {
            memo[k] = 0;
            for (int m = k; m <= n; m += k) memo[k] += total[m];
        }
        out[j] = memo[k];
    }
    free(nxt);
    free(link);
    free(length);
    free(place);
    free(common);
    free(times);
    free(start);
    free(order);
    free(total);
    free(memo);
}

int main(void) {
    static char s[50005];
    int q;
    if (scanf("%50004s %d", s, &q) != 2) return 0;
    int* ks = malloc(q * sizeof(int));
    long long* out = malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d", &ks[i]);
    rhythm_counts(s, strlen(s), ks, q, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
