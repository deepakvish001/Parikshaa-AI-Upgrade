#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    long long p = a * b;      /* up to 10^18 in size, so 64-bit */
    if (p > 0) {
        printf("POSITIVE\n");
    } else {
        if (p < 0) {
            printf("NEGATIVE\n");
        } else {
            printf("ZERO\n");
        }
    }
    return 0;
}
