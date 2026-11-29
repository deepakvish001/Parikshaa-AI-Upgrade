#include <stdio.h>

/* Print the binary digits of n with putchar, using recursion.
   First the bits of n / 2 (only if n >= 2), then the last bit n % 2: print it AFTER the call.
   0 must print "0". */
void to_binary(long long n) {
    /* TODO: your code here */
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
