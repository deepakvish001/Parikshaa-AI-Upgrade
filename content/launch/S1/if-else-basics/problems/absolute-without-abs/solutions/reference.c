#include <stdio.h>

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 0;
    if (x < 0) {                 /* in long long, -(-2147483648) = 2147483648 fits */
        x = -x;
    }
    printf("%lld\n", x);
    return 0;
}
