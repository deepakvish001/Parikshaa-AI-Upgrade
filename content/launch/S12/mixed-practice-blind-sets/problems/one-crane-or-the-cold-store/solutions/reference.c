#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_ratio(const void* x, const void* y) {
    const long long* a = (const long long*)x;
    const long long* b = (const long long*)y;
    long long left = a[0] * b[1], right = b[0] * a[1];
    return (left > right) - (left < right);
}

/* boats[i] = {t, d, p}. Return the smallest total. May reorder boats. */
long long least_loss(int n, long long (*boats)[3]) {
    qsort(boats, n, sizeof(boats[0]), by_ratio);
    long long big = 1000000000000000000LL;
    int total = 0;
    for (int i = 0; i < n; i++) total += (int)boats[i][0];
    long long* best = (long long*)malloc((total + 1) * sizeof(long long));
    for (int i = 0; i <= total; i++) best[i] = big;
    best[0] = 0;
    int reach = 0;
    for (int i = 0; i < n; i++) {
        int t = (int)boats[i][0];
        reach += t;
        for (int used = reach; used >= 0; used--) {
            long long away = best[used] + boats[i][2];
            long long keep = used >= t ? best[used - t] + boats[i][1] * used : big;
            best[used] = away < keep ? away : keep;
        }
    }
    long long answer = big;
    for (int i = 0; i <= total; i++)
        if (best[i] < answer) answer = best[i];
    free(best);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long (*boats)[3] = malloc(n * sizeof(*boats));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &boats[i][0], &boats[i][1], &boats[i][2]);
    printf("%lld\n", least_loss(n, boats));
    free(boats);
    return 0;
}
