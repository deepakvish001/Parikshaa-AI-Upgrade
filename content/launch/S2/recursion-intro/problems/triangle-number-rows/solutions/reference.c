#include <stdio.h>

static int printed = 0;  /* how many numbers are on the line so far */

long long triangle(int k) {
    /* Base case: a stack with 0 rows has 0 laddoos. It is not printed. */
    if (k == 0) return 0;
    /* Leap of faith: triangle(k - 1) returns T(k - 1) and has already printed T(1) .. T(k - 1). */
    long long before = triangle(k - 1);
    long long t = before + k;
    if (printed > 0) putchar(' ');
    printf("%lld", t);
    printed++;
    return t;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    triangle(n);
    putchar('\n');
    return 0;
}
