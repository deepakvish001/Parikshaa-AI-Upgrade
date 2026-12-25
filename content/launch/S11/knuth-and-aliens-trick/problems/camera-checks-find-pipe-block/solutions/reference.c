#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w[0..n-1] are the past counts of the joints. Returns the least bill or -1. */
long long least_checks(int n, int h, const int* w) {
    if (n > (1 << h)) return -1;
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + w[i];
    const long long BIG = 1LL << 60;
    long long* old = (long long*)malloc((size_t)n * n * sizeof(long long));
    long long* cur = (long long*)malloc((size_t)n * n * sizeof(long long));
    int* cut = (int*)calloc((size_t)n * n, sizeof(int));
    for (int i = 0; i < n * n; i++) old[i] = BIG;
    for (int i = 0; i < n; i++) old[i * n + i] = 0;
    int last = h < n - 1 ? h : n - 1;
    for (int depth = 1; depth <= last; depth++) {
        int half = 1 << (depth - 1);
        for (int i = 0; i < n * n; i++) cur[i] = BIG;
        for (int i = 0; i < n; i++) {
            cur[i * n + i] = 0;
            cut[i * n + i] = i;
        }
        for (int size = 2; size <= n && size <= 2 * half; size++) {
            for (int i = 0; i + size <= n; i++) {
                int j = i + size - 1;
                int low = cut[i * n + j - 1];
                if (low < j - half) low = j - half;
                int high = cut[(i + 1) * n + j];
                if (high > i + half - 1) high = i + half - 1;
                if (high > j - 1) high = j - 1;
                long long best = BIG;
                int where = low;
                for (int k = low; k <= high; k++) {
                    long long total = old[i * n + k] + old[(k + 1) * n + j];
                    if (total < best) {
                        best = total;
                        where = k;
                    }
                }
                cur[i * n + j] = best + before[j + 1] - before[i];
                cut[i * n + j] = where;
            }
        }
        long long* swap = old;
        old = cur;
        cur = swap;
    }
    long long answer = old[n - 1];
    free(before);
    free(old);
    free(cur);
    free(cut);
    return answer;
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", least_checks(n, h, w));
    free(w);
    return 0;
}
