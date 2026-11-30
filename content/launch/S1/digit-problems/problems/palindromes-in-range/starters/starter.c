#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;   /* the first token a and the last token b are already read */

    /* yahan likho: for each i from a to b (both included), reverse a copy of i with a digit loop and count i when the reverse equals i; print the count */

    return 0;
}
