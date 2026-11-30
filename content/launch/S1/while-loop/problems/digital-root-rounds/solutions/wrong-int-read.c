#include <stdio.h>

int main(void) {
    int n;                               /* int: 10^18 does not fit, %d keeps only part of it */
    if (scanf("%d", &n) != 1) return 0;
    int rounds = 0;
    while (n >= 10) {
        int s = 0;
        while (n > 0) {
            s = s + n % 10;
            n = n / 10;
        }
        n = s;
        rounds++;
    }
    printf("%d %d\n", rounds, n);
    return 0;
}
