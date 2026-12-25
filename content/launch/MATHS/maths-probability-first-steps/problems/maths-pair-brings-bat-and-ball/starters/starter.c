#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long gcd_of(long long x, long long y) {
    return y == 0 ? x : gcd_of(y, x % y);
}

static long long pairs_of(long long k) {
    return k * (k - 1) / 2;
}

/* Writes p and q: the probability that a random pair can start a game. */
void play_chance(const char* bat, const char* ball, long long* p, long long* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
