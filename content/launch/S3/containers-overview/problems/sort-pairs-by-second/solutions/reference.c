#include <stdio.h>
#include <stdlib.h>

/* One tailoring order: number a, delivery day b. */
typedef struct {
    int a, b;
} Order;

/* qsort wants a negative number, 0 or a positive number. Compare, never subtract. */
static int cmp_order(const void *pa, const void *pb) {
    const Order *x = pa, *y = pb;
    if (x->b != y->b) return x->b < y->b ? -1 : 1;
    if (x->a != y->a) return x->a < y->a ? -1 : 1;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Order *orders = malloc(sizeof(Order) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d %d", &orders[i].a, &orders[i].b) != 2) return 0;
    qsort(orders, (size_t)n, sizeof(Order), cmp_order);
    char *out = malloc((size_t)n * 24 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, "%d %d\n", orders[i].a, orders[i].b);
    fwrite(out, 1, len, stdout);
    free(out);
    free(orders);
    return 0;
}
