#include <stdio.h>
#include <string.h>

static long long s[50000];
static int sz = 0;

/* Put plate x on top of the stack: the top is the last used box. */
void push_plate(long long x) {
    s[sz] = x;
    sz++;
}

/* Take the top plate off and print its number, or EMPTY. */
void pop_plate(void) {
    if (sz == 0) {
        printf("EMPTY\n");
        return;
    }
    sz--;
    printf("%lld\n", s[sz]);
}

/* Print the number of the top plate without removing it, or EMPTY. */
void top_plate(void) {
    if (sz == 0) {
        printf("EMPTY\n");
        return;
    }
    printf("%lld\n", s[sz - 1]);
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
