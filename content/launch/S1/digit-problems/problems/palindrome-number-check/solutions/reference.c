#include <stdio.h>

int main(void) {
    long long n;                    /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    long long original = n;         /* the loop destroys n, so keep a copy */
    long long rev = 0;              /* the reverse can have 18 digits too: also 64 bits */
    while (n > 0) {
        rev = rev * 10 + n % 10;
        n = n / 10;
    }
    if (rev == original) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
