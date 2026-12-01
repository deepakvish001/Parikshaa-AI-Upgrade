#include <stdio.h>

/* The same idea as "(" + brackets(d - 1) + ")", printed directly:
   one '(' before the call, the inner pairs from the call, one ')' after it. */
void brackets(int d) {
    /* Base case: depth 0 is the empty string, no brackets at all. */
    if (d == 0) return;
    putchar('(');
    brackets(d - 1);
    putchar(')');
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int d;
        scanf("%d", &d);
        brackets(d);
        putchar('\n');
    }
    return 0;
}
