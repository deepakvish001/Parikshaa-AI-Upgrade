#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* how many rings happen at minutes <= x */
long long rings_up_to(long long s, long long k, long long x) {
    if (x < s) return 0;
    return (x - s) / k + 1;
}

/* the bell rings at s, s+k, s+2k, ... Return the rings in [low, high]. */
long long count_bells(long long s, long long k, long long low, long long high) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
