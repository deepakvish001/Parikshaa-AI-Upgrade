#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* lo[i] and hi[i] are the smallest and the largest quality at stall i (from 0). */
int total_best(int n, const int* lo, const int* hi) {
    int top = 0;
    for (int i = 0; i < n; i++) if (hi[i] > top) top = hi[i];
    long long* cnt = (long long*)calloc(top + 1, sizeof(long long));
    long long* diff = (long long*)calloc(top + 2, sizeof(long long));
    cnt[0] = 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int low = lo[i], high = hi[i];
        long long zero = 0;
        for (int d = 0; d <= top + 1; d++) diff[d] = 0;
        for (int d = 0; d <= top; d++) {
            long long c = cnt[d];
            if (c == 0) continue;
            if (high <= d) {
                zero += c * (high - low + 1);
                continue;
            }
            if (low <= d) {
                zero += c * (d - low + 1);
                diff[1] += c;
            } else {
                diff[low - d] += c;
            }
            diff[high - d + 1] -= c;
        }
        cnt[0] = zero % MOD;
        long long run = 0, gain = 0;
        for (int d = 1; d <= top; d++) {
            run += diff[d];
            cnt[d] = run % MOD;
            gain += d * cnt[d];
        }
        total = (total * (high - low + 1) + gain) % MOD;
    }
    free(cnt);
    free(diff);
    return (int)total;
}

int main(void) {
    int n;
    static int lo[1000], hi[1000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    printf("%d\n", total_best(n, lo, hi));
    return 0;
}
