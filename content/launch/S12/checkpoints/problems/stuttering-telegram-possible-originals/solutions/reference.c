#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 2147483647LL
static long long prefix[60001], power[60001];

static int same(int a, int b, int len) {
    long long x = (prefix[a + len] - prefix[a] * power[len] % MOD + MOD) % MOD;
    long long y = (prefix[b + len] - prefix[b] * power[len] % MOD + MOD) % MOD;
    return x == y;
}

/* Returns the number of different originals that could have become s. */
int count_originals(const char* s) {
    int n = (int)strlen(s);
    long long base = 1000 + (long long)((size_t)&n % 999983);
    power[0] = 1;
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = (prefix[i] * base + s[i]) % MOD;
        power[i + 1] = power[i] * base % MOD;
    }
    int total = 0;
    for (int len = 1; len <= n / 2; len++) {
        int anchor = 0, last = n - len;
        while (anchor < last) {
            int other = anchor + len;
            if (s[anchor] != s[other]) {
                anchor += len;
                continue;
            }
            int limit = last - anchor, right = 1, step = 1;
            while (right + step <= limit && same(anchor + right, other + right, step)) right += step, step *= 2;
            while (step > 1) {
                step /= 2;
                if (right + step <= limit && same(anchor + right, other + right, step)) right += step;
            }
            int reach = anchor < len ? anchor : len;
            int low = 0;
            step = 1;
            while (low + step <= reach && same(anchor - low - step, other - low - step, step)) low += step, step *= 2;
            while (step > 1) {
                step /= 2;
                if (low + step <= reach && same(anchor - low - step, other - low - step, step)) low += step;
            }
            if (low + right >= len) total++;
            anchor = ((anchor + right) / len + 1) * len;
        }
    }
    return total;
}

int main(void) {
    static char s[60005];
    if (scanf("%60000s", s) != 1) return 0;
    printf("%d\n", count_originals(s));
    return 0;
}
