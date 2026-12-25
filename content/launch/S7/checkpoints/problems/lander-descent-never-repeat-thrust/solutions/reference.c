#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_descents(int n) {
    const long long mod = 1000000007;
    static long long one[100005], two[100005], three[100005];
    long long total = 0;
    for (int h = 1; h <= n; h++) {
        one[h] = h == 1 ? 1 : (two[h - 1] + three[h - 1]) % mod;
        if (h >= 2) two[h] = h == 2 ? 1 : (one[h - 2] + three[h - 2]) % mod;
        if (h >= 3) three[h] = h == 3 ? 1 : (one[h - 3] + two[h - 3]) % mod;
        total = (one[h] + two[h] + three[h]) % mod;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%lld\n", count_descents(n));
    return 0;
}
