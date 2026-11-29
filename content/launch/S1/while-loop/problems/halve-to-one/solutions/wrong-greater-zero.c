#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int steps = 0;
    /* n > 0 instead of n > 1: the loop also halves 1 into 0 and counts 1 extra step */
    while (n > 0) {
        n = n / 2;
        steps++;
    }
    printf("%d\n", steps);
    return 0;
}
