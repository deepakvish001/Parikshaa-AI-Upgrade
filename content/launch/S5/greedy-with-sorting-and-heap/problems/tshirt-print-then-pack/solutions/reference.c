#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long a, b;
} Order;

/* Johnson's order: first the orders with a < b, by a ascending; then the rest, by b descending. */
static int johnson(const void *x, const void *y) {
    const Order *p = (const Order *)x, *q = (const Order *)y;
    int gp = p->a < p->b ? 0 : 1, gq = q->a < q->b ? 0 : 1;
    if (gp != gq) return gp - gq;
    if (gp == 0) return (p->a > q->a) - (p->a < q->a);
    return (p->b < q->b) - (p->b > q->b);
}

/* Two stations in a row: the printer, then the packing table, both in the same order. */
long long fastest_finish(Order *o, int n) {
    qsort(o, n, sizeof(Order), johnson);
    long long printer = 0, packer = 0;
    for (int i = 0; i < n; i++) {
        printer += o[i].a;
        packer = (packer > printer ? packer : printer) + o[i].b;
    }
    return packer;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        Order *o = malloc(sizeof(Order) * n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &o[i].a, &o[i].b);
        printf("%lld\n", fastest_finish(o, n));
        free(o);
    }
    return 0;
}
