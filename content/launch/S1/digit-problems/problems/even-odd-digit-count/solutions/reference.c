#include <stdio.h>

int main(void) {
    long long n;                    /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    int even = 0, odd = 0;
    if (n == 0) {
        even = 1;                   /* 0 is written as one digit 0, and 0 is even; the loop below would not run */
    }
    while (n > 0) {
        long long d = n % 10;
        if (d % 2 == 0) {
            even++;
        } else {
            odd++;
        }
        n = n / 10;
    }
    printf("%d %d\n", even, odd);
    return 0;
}
