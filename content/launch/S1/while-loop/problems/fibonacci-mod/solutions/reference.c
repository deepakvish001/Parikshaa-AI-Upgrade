#include <stdio.h>

int main(void) {
    const long long MOD = 1000000007LL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long a = 0;   /* F(i) */
    long long b = 1;   /* F(i + 1) */
    int i = 0;
    while (i < n) {
        long long c = (a + b) % MOD;
        a = b;
        b = c;
        i++;
    }
    printf("%lld\n", a);
    return 0;
}
