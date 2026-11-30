#include <stdio.h>

int main(void) {
    long long a, b, c, d;
    if (scanf("%lld %lld %lld %lld", &a, &b, &c, &d) != 4) return 0;
    long long left = a * d;      /* up to 10^18, so 64-bit */
    long long right = c * b;
    if (left > right) {
        printf("FIRST\n");
    } else {
        if (right > left) {
            printf("SECOND\n");
        } else {
            printf("EQUAL\n");
        }
    }
    return 0;
}
