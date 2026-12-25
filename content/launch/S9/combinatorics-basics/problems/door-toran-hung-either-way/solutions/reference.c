#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_torans(int k, const char* s) {
    const long long MOD = 1000000007LL;
    int n = strlen(s);
    long long one_way = 1, both_ways = 1, palins = 1;
    for (int i = 0; i < n; i++) {
        char a = s[i], b = s[n - 1 - i];
        if (a == '?') one_way = one_way * k % MOD;
        long long ways = (a == '?' && b == '?') ? k : (a == b || a == '?' || b == '?') ? 1 : 0;
        both_ways = both_ways * ways % MOD;
        if (i <= n - 1 - i) palins = palins * ways % MOD;
    }
    return ((2 * one_way - both_ways + palins) % MOD + MOD) % MOD * ((MOD + 1) / 2) % MOD;
}

int main(void) {
    static char s[200005];
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    printf("%lld\n", count_torans(k, s));
    return 0;
}
