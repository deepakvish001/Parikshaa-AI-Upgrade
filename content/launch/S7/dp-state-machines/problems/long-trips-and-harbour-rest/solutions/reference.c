#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_haul(int n, int m, int r, const int* catches) {
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + catches[i];
    long long start = -1000000000000000LL;
    for (int i = 1; i <= n; i++) {
        best[i] = best[i - 1];
        int j = i - m;
        if (j >= 0) {
            long long value = best[j - r > 0 ? j - r : 0] - pre[j];
            if (value > start) start = value;
            if (start + pre[i] > best[i]) best[i] = start + pre[i];
        }
    }
    long long result = best[n];
    free(pre);
    free(best);
    return result;
}

int main(void) {
    static int catches[100000];
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &catches[i]);
    printf("%lld\n", best_haul(n, m, r, catches));
    return 0;
}
