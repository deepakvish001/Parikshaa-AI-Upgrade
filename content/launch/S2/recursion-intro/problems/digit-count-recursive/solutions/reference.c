#include <stdio.h>

int digit_count(long long n) {
    /* Base case: a number below 10 (0 included) has exactly one digit. */
    if (n < 10) return 1;
    /* Leap of faith: digit_count(n / 10) counts all digits but the last one. */
    int rest = digit_count(n / 10);
    return rest + 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", digit_count(n));
    }
    return 0;
}
