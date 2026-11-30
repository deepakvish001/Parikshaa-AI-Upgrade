#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long pairs2 = n * (n - 1);   /* at most about 4 * 10^18: fits */
    long long shakes = pairs2 / 2;
    printf("%lld\n", shakes);
    return 0;
}
