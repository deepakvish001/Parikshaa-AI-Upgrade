#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cur_[31][21][1001], nxt_[31][21][1001];

static int by_height_(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}
/* Return the number of ways modulo 998244353. */
int count_trios(int n, int limit, const int* height) {
    const int MOD = 998244353;
    int h[60];
    memcpy(h, height, n * sizeof(int));
    qsort(h, n, sizeof(int), by_height_);
    memset(cur_, 0, sizeof cur_);
    cur_[0][0][0] = 1;
    for (int i = 0; i < n; i++) {
        int step = i ? h[i] - h[i - 1] : 0, left = n - i - 1;
        memset(nxt_, 0, sizeof nxt_);
        for (int one = 0; one <= 30; one++)
            for (int two = 0; two <= 20; two++) {
                int cost = (one + two) * step;
                for (int used = 0; used + cost <= limit; used++) {
                    long long v = cur_[one][two][used];
                    if (!v) continue;
                    int now = used + cost;
                    if (2 * (one + 1) + two <= left) nxt_[one + 1][two][now] = (nxt_[one + 1][two][now] + v) % MOD;
                    if (one && 2 * (one - 1) + two + 1 <= left) nxt_[one - 1][two + 1][now] = (nxt_[one - 1][two + 1][now] + v * one) % MOD;
                    if (two && 2 * one + two - 1 <= left) nxt_[one][two - 1][now] = (nxt_[one][two - 1][now] + v * two) % MOD;
                }
            }
        memcpy(cur_, nxt_, sizeof cur_);
    }
    long long total = 0;
    for (int used = 0; used <= limit; used++) total = (total + cur_[0][0][used]) % MOD;
    return (int)total;
}

int main(void) {
    int n, limit, height[60];
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    printf("%d\n", count_trios(n, limit, height));
    return 0;
}
