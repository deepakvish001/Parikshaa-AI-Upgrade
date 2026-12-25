#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[i], length[i] and joy[i] are for enclosure i = 1..n; index 0 is not used. */
long long best_tour(int n, int k, const int* parent, const long long* length, const long long* joy) {
    const long long none = -1000000000000000000LL;
    static long long* best[2001];
    static int len[2001];
    static long long cur[2002];
    for (int i = 1; i <= n; i++) {
        best[i] = malloc(2 * sizeof(long long));
        best[i][0] = none;
        best[i][1] = joy[i];
        len[i] = 2;
    }
    for (int child = n; child >= 2; child--) {
        int up = parent[child], as = len[up], bs = len[child];
        long long* a = best[up];
        long long* b = best[child];
        int size = as + bs - 2 < k ? as + bs - 2 : k;
        for (int i = 0; i <= size; i++) cur[i] = i < as ? a[i] : none;
        for (int i = 1; i < as && i < size; i++)
            for (int j = 1; j < bs && i + j <= size; j++) {
                long long v = a[i] + b[j] - 2 * length[child];
                if (v > cur[i + j]) cur[i + j] = v;
            }
        long long* kept = malloc((size + 1) * sizeof(long long));
        for (int i = 0; i <= size; i++) kept[i] = cur[i];
        free(a);
        free(b);
        best[up] = kept;
        len[up] = size + 1;
    }
    return best[1][k];
}

int main(void) {
    int n, k;
    static int parent[2001];
    static long long joy[2001], length[2001];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%lld", &joy[i]);
    for (int i = 2; i <= n; i++) scanf("%d %lld", &parent[i], &length[i]);
    printf("%lld\n", best_tour(n, k, parent, length, joy));
    return 0;
}
