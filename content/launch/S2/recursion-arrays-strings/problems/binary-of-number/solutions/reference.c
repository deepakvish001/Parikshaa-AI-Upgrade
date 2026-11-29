#include <stdio.h>

void to_binary(long long n) {
    /* Recursive case first: the bits of n / 2 come before the last bit. */
    if (n >= 2) to_binary(n / 2);
    /* Print after the call: the deepest call (the first bit) prints first. */
    putchar((int)('0' + n % 2));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        to_binary(n);
        putchar('\n');
    }
    return 0;
}
