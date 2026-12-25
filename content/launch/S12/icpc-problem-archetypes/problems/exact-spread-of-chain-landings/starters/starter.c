#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void print_number(unsigned __int128 v) {
    char digits[50];
    int length = 0;
    do {
        digits[length++] = (char)('0' + (int)(v % 10));
        v /= 10;
    } while (v > 0);
    while (length > 0) putchar(digits[--length]);
}

/* Writes the variance in lowest terms to p and q. */
void wear_spread(long long nn, long long mm, long long aa, long long bb, unsigned __int128* p, unsigned __int128* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
