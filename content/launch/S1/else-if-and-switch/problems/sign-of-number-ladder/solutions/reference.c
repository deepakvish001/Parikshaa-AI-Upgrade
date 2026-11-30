#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    /* 3 outcomes: 2 tests, and the final else is the only case left, 0 */
    if (n > 0) {
        printf("POSITIVE\n");
    } else if (n < 0) {
        printf("NEGATIVE\n");
    } else {
        printf("ZERO\n");
    }
    return 0;
}
