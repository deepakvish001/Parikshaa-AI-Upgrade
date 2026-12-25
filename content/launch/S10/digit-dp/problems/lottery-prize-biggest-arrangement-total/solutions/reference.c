#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n is N as a string. Returns the sum of all prizes modulo 1000000007. */
long long prize_fund(const char* n) {
    const long long mod = 1000000007;
    static long long power[705], ones[705], weight[705], loose[705];
    int width = strlen(n);
    power[0] = 1;
    for (int i = 1; i <= width; i++) {
        power[i] = power[i - 1] * 10 % mod;
        ones[i] = (ones[i - 1] * 10 + 1) % mod;
    }
    for (int c = 0; c <= width; c++) weight[c] = ones[c] * power[width - c] % mod;
    long long total = 0;
    for (int t = 1; t <= 9; t++) {
        memset(loose, 0, sizeof(loose));
        int tight = 0;
        for (int i = 0; i < width; i++) {
            int b = n[i] - '0';
            for (int c = i + 1; c >= 0; c--)
                loose[c] = (loose[c] * t + (c > 0 ? loose[c - 1] : 0) * (10 - t)) % mod;
            loose[tight] += b < t ? b : t;
            loose[tight + 1] += b > t ? b - t : 0;
            if (b >= t) tight++;
        }
        loose[tight] += 1;
        for (int c = 0; c <= width; c++) total = (total + loose[c] % mod * weight[c]) % mod;
    }
    return total;
}

int main(void) {
    static char n[705];
    if (scanf("%700s", n) != 1) return 0;
    printf("%lld\n", prize_fund(n));
    return 0;
}
