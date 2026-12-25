#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_sizes(long long n, long long K, long long p, int e) {
    long long top[64], cap[64];
    int length = 0;
    for (long long x = n, y = K; x > 0; x /= p, y /= p) {
        top[length] = x % p;
        cap[length] = y % p;
        length++;
    }
    if (e >= length) return 0;
    /* counts may pass 2^64 on the way; the final answer fits, so wrapping is harmless */
    unsigned long long ways[6][64] = {{0}}, after[6][64];
    ways[1][0] = 1;
    for (int i = 0; i < length; i++) {
        long long a = top[i], h = cap[i];
        memset(after, 0, sizeof after);
        for (int borrow = 0; borrow < 2; borrow++) {
            for (int side = 0; side < 3; side++) {
                for (int out = 0; out < 2; out++) {
                    long long low = out ? a - borrow + 1 : 0;
                    long long high = out ? p - 1 : a - borrow;
                    if (low > high) continue;
                    long long under = (high < h - 1 ? high : h - 1) - low + 1;
                    long long over = high - (low > h + 1 ? low : h + 1) + 1;
                    long long choices[3];
                    choices[0] = under > 0 ? under : 0;
                    choices[1] = 0;
                    choices[2] = over > 0 ? over : 0;
                    choices[side] += (low <= h && h <= high) ? 1 : 0;
                    for (int next = 0; next < 3; next++)
                        for (int c = 0; c <= e; c++)
                            after[out * 3 + next][c + out < e ? c + out : e] += ways[borrow * 3 + side][c] * (unsigned long long)choices[next];
                }
            }
        }
        memcpy(ways, after, sizeof ways);
    }
    return (long long)(ways[0][e] + ways[1][e]);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, K, p;
        int e;
        if (scanf("%lld %lld %lld %d", &n, &K, &p, &e) != 4) return 0;
        printf("%lld\n", count_sizes(n, K, p, e));
    }
    return 0;
}
