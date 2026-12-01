#include <stdio.h>

int main(void) {
    long long n;                /* up to 10^18: needs 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    int largest = 0;            /* a digit is never below 0 */
    int smallest = 9;           /* a digit is never above 9 */
    if (n == 0) {
        smallest = 0;           /* 0 is one digit 0, but the loop below would not run for it */
    }
    while (n > 0) {
        int d = (int) (n % 10);
        if (d > largest) {
            largest = d;
        }
        if (d < smallest) {
            smallest = d;
        }
        n = n / 10;
    }
    printf("%d %d\n", largest, smallest);
    return 0;
}
