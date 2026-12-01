#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long rev = 0;          /* the reverse can have 18 digits too: also 64 bits */
    while (n > 0) {
        int d = (int) (n % 10);
        rev = rev * 10 + d;
        n = n / 10;
    }
    printf("%lld\n", rev);
    return 0;
}
