#include <stdio.h>

int main(void) {
    long long a, d;
    int c;
    if (scanf("%lld %lld %d", &a, &d, &c) != 3) return 0;   /* first stone, step and number of stones, already read */

    /* yahan likho: with a for loop of c rounds, print the c positions a, a + d, a + 2d, ... with %lld on one line, separated by single spaces */

    return 0;
}
