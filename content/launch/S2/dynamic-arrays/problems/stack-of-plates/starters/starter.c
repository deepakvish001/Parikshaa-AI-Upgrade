#include <stdio.h>
#include <string.h>

static long long s[50000];
static int sz = 0;

/* Put plate x on top of the stack. Tip: let the top be the last used box, s[sz - 1]. */
void push_plate(long long x) {
    /* TODO: your code here */
}

/* Take the top plate off and print its number, or EMPTY. */
void pop_plate(void) {
    /* TODO: your code here */
    printf("EMPTY\n");
}

/* Print the number of the top plate without removing it, or EMPTY. */
void top_plate(void) {
    /* TODO: your code here */
    printf("EMPTY\n");
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char op[8];
    while (q--) {
        scanf("%7s", op);
        if (strcmp(op, "push") == 0) {
            long long x;
            scanf("%lld", &x);
            push_plate(x);
        } else if (strcmp(op, "pop") == 0) {
            pop_plate();
        } else if (strcmp(op, "top") == 0) {
            top_plate();
        } else {
            printf("%d\n", sz);
        }
    }
    return 0;
}
