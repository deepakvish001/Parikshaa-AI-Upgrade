#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    int count = 0;
    if (n == 0) {
        count = 1;              /* 0 is written with 1 digit, but the loop below would not run for it */
    }
    while (n > 0) {
        n = n / 10;
        count++;
    }
    printf("%d\n", count);
    return 0;
}
