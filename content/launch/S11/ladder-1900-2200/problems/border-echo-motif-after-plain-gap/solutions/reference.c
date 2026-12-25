#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD ((1ULL << 61) - 1)

static unsigned long long mul(unsigned long long a, unsigned long long b) {
    __uint128_t z = (__uint128_t)a * b;
    unsigned long long r = (unsigned long long)(z & MOD) + (unsigned long long)(z >> 61);
    return r >= MOD ? r - MOD : r;
}

static unsigned long long pw[50005], fh[50005], bh[50005];

static int matching(const unsigned long long* h, int a, int b, int cap) {
    int low = 0, high = cap;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        unsigned long long x = (h[a + mid] + MOD - mul(h[a], pw[mid])) % MOD;
        unsigned long long y = (h[b + mid] + MOD - mul(h[b], pw[mid])) % MOD;
        if (x == y) low = mid;
        else high = mid - 1;
    }
    return low;
}

long long count_echoes(const char* s, int g) {
    int n = strlen(s);
    pw[0] = 1;
    for (int i = 0; i < n; i++) {
        pw[i + 1] = mul(pw[i], 1000003);
        fh[i + 1] = (mul(fh[i], 1000003) + s[i]) % MOD;
        bh[i + 1] = (mul(bh[i], 1000003) + s[n - 1 - i]) % MOD;
    }
    long long total = 0;
    for (int size = 1; size <= (n - g) / 2; size++) {
        int d = size + g;
        for (int p = 0; p < n - d; p += size) {
            int fcap = size < n - d - p ? size : n - d - p;
            int f1 = matching(fh, p, p + d, fcap);
            int f2 = f1 == fcap ? f1 : f1 + 1 + matching(fh, p + f1 + 1, p + d + f1 + 1, fcap - f1 - 1);
            int bcap = p < size - 1 ? p : size - 1;
            int a = n - p, b = n - p - d;
            int b1 = matching(bh, a, b, bcap);
            int b2 = b1 == bcap ? b1 : b1 + 1 + matching(bh, a + b1 + 1, b + b1 + 1, bcap - b1 - 1);
            int low = size - f2 > 0 ? size - f2 : 0;
            if (b1 >= low) total += b1 - low + 1;
            low = size - f1 > b1 + 1 ? size - f1 : b1 + 1;
            if (b2 >= low) total += b2 - low + 1;
        }
    }
    return total;
}

int main(void) {
    int n, g;
    static char s[50005];
    if (scanf("%d %d %50004s", &n, &g, s) != 3) return 0;
    printf("%lld\n", count_echoes(s, g));
    return 0;
}
