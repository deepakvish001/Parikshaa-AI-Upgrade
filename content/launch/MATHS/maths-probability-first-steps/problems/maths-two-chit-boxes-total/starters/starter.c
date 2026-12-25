#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

/* Writes p and q: the probability that the two chits add up to s. */
void total_chance(int a, int b, int s, long long* p, long long* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
