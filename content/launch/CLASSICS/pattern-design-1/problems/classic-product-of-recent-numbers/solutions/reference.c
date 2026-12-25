#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long prod[100005];
static int size = 1;

/* Note one throw with x points. */
void add(int x) {
    prod[0] = 1;
    if (x == 0) {
        size = 1;
    } else {
        prod[size] = prod[size - 1] * x;
        size++;
    }
}

/* Return the product of the last k points. */
long long last_product(int k) {
    if (k >= size) return 0;
    return prod[size - 1] / prod[size - 1 - k];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char op;
        int v;
        if (scanf(" %c %d", &op, &v) != 2) break;
        if (op == '+') add(v);
        else printf("%lld\n", last_product(v));
    }
    return 0;
}
