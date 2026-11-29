#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int steps = 0;
    /* stop as soon as n is 1: reaching 1 is the goal, it needs no more halving */
    while (n > 1) {
        n = n / 2;
        steps++;
    }
    printf("%d\n", steps);
    return 0;
}
