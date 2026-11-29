#include <stdio.h>

int main(void) {
    const long long MOD = 1000000007LL;
    long long a;
    int b;
    if (scanf("%lld %d", &a, &b) != 2) return 0;
    long long result = 1;
    for (int i = 1; i <= b; i++) {
        result = result * a % MOD;
    }
    printf("%lld\n", result);
    return 0;
}
