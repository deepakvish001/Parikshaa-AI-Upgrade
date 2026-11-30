#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long x = 1;                /* long long: x can pass 2^31 - 1 */
    int count = 0;
    while (x <= n) {
        x = 2 * x + 1;
        count = count + 1;
    }
    printf("%lld %d\n", x, count);
    return 0;
}
