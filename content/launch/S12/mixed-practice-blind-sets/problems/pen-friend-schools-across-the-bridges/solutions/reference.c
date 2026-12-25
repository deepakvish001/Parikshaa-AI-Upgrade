#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Island i (2..n) has a bridge of length w[i] to island par[i] < i. Returns the smallest total. */
long long least_walk(int n, int m, const int* par, const int* w) {
    int need = 2 * m;
    long long** best = malloc((n + 1) * sizeof(long long*));
    int* len = malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        best[i] = calloc(2, sizeof(long long));
        len[i] = 2;
    }
    for (int child = n; child >= 2; child--) {
        int p = par[child];
        int size = len[p] + len[child] - 1;
        if (size > need + 1) size = need + 1;
        long long* merged = malloc(size * sizeof(long long));
        for (int k = 0; k < size; k++) merged[k] = 1LL << 62;
        for (int a = 0; a < len[p] && a < size; a++)
            for (int b = 0; b < len[child] && a + b < size; b++) {
                long long total = best[p][a] + best[child][b] + ((b & 1) ? w[child] : 0);
                if (total < merged[a + b]) merged[a + b] = total;
            }
        free(best[p]);
        free(best[child]);
        best[p] = merged;
        len[p] = size;
    }
    long long answer = best[1][need];
    free(best[1]);
    free(best);
    free(len);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* par = calloc(n + 1, sizeof(int));
    int* w = calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &par[i], &w[i]);
    printf("%lld\n", least_walk(n, m, par, w));
    free(par);
    free(w);
    return 0;
}
