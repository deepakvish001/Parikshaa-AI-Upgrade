#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long g[1502][1504];

static long long walk(const char* n, int with_itself) {
    int size = (int)strlen(n), h = 0;
    long long total = 0;
    static int stack[1502];
    for (int length = 2; length < size; length += 2) total = (total + 9 * g[length - 1][1]) % MOD;
    if (size % 2) return total;
    for (int i = 0; i < size; i++) {
        long long add = 0;
        for (int d = i == 0 ? 1 : 0; d < n[i] - '0'; d++)
            add += g[size - 1 - i][h > 0 && stack[h - 1] == d ? h - 1 : h + 1];
        total = (total + add) % MOD;
        if (h > 0 && stack[h - 1] == n[i] - '0') h--;
        else stack[h++] = n[i] - '0';
    }
    if (with_itself && h == 0) total = (total + 1) % MOD;
    return total;
}

/* lo and hi are strings of digits. Returns the count modulo 1000000007. */
long long count_vanishing(const char* lo, const char* hi) {
    int longest = (int)strlen(hi);
    g[0][0] = 1;
    for (int r = 1; r <= longest; r++) {
        g[r][0] = 10 * g[r - 1][1] % MOD;
        for (int h = 1; h <= longest; h++) g[r][h] = (9 * g[r - 1][h + 1] + g[r - 1][h - 1]) % MOD;
    }
    return (walk(hi, 1) - walk(lo, 0) + MOD) % MOD;
}

int main(void) {
    static char lo[1505], hi[1505];
    if (scanf("%1504s %1504s", lo, hi) != 2) return 0;
    printf("%lld\n", count_vanishing(lo, hi));
    return 0;
}
