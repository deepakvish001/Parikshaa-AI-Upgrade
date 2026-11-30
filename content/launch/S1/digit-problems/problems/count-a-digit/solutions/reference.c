#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    int d;
    if (scanf("%lld %d", &n, &d) != 2) return 0;
    int count = 0;
    if (n == 0 && d == 0) {
        count = 1;              /* 0 is written as one digit 0, but the loop below would not run for it */
    }
    while (n > 0) {
        int last = (int) (n % 10);
        if (last == d) {
            count++;
        }
        n = n / 10;
    }
    printf("%d\n", count);
    return 0;
}
