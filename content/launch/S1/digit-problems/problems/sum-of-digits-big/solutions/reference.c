#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    int total = 0;              /* at most 18 nines = 162, so int is enough */
    while (n > 0) {
        int d = (int) (n % 10);
        total = total + d;
        n = n / 10;
    }
    printf("%d\n", total);
    return 0;
}
