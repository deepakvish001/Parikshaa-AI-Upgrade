#include <stdio.h>

int main(void) {
    long long a, L;
    if (scanf("%lld %lld", &a, &L) != 2) return 0;
    int k = 1;
    long long p = a;
    /* p is always a^k; p <= L / a means p * a <= L, tested without computing p * a */
    while (p <= L / a) {
        p = p * a;
        k++;
    }
    if (p <= L) {
        k++;
    }
    printf("%d\n", k);
    return 0;
}
