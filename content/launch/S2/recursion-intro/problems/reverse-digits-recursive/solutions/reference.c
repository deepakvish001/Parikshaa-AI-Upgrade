#include <stdio.h>

char digits[32];  /* the digits written so far for the current number */
int len = 0;

void write_reversed(long long n) {
    /* Base case: one digit left. Write it, and the number is done. */
    if (n < 10) {
        digits[len++] = (char)('0' + n);
        return;
    }
    /* Write the last digit first, then trust write_reversed(n / 10) for the rest. */
    digits[len++] = (char)('0' + n % 10);
    write_reversed(n / 10);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        len = 0;
        write_reversed(n);
        digits[len] = '\0';
        puts(digits);
    }
    return 0;
}
