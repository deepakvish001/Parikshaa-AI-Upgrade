#include <stdio.h>

static int printed = 0;  /* how many numbers are on the line so far */

/* Return T(k) = T(k - 1) + k, and print T(k) on the way back up
   (a space before every number except the first). */
long long triangle(int k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    triangle(n);
    putchar('\n');
    return 0;
}
