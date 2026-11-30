#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long product = n * (n + 1) * (2 * n + 1);   /* at most about 2 * 10^18: fits */
    long long squares = product / 6;
    printf("%lld\n", squares);
    return 0;
}
