#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    /* only the loop prints: for n = 0 the condition is false at once, so nothing is printed */
    while (n > 0) {
        printf("%lld ", n % 10);
        n = n / 10;
    }
    printf("\n");
    return 0;
}
