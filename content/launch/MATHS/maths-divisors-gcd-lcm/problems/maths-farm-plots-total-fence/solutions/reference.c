#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_fence(long long n) {
    long long total = 0;
    for (long long a = 1; a * a <= n; a++) {
        if (n % a == 0) total += 2 * (a + n / a);
    }
    return total;
}

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    printf("%lld\n", total_fence(n));
    return 0;
}
