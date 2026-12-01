#include <stdio.h>

/* Print d opening brackets followed by d closing brackets, using recursion:
   one '(' before the call for d - 1, and one ')' after it. */
void brackets(int d) {
    /* TODO: your code here */
    return;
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
