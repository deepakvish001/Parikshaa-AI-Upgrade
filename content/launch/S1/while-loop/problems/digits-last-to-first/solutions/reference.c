#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    /* the last digit is printed before the loop, so 0 still prints "0" */
    printf("%lld", n % 10);
    n = n / 10;
    while (n > 0) {
        printf(" %lld", n % 10);
        n = n / 10;
    }
    printf("\n");
    return 0;
}
