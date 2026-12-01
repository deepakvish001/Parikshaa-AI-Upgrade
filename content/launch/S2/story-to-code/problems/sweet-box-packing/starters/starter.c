#include <stdio.h>

struct packing {
    long long dozen;
    long long half;
    long long single;
    long long boxes;
};

static long long orders[10000];
static struct packing result[10000];

/* For every order: the boxes of 12, the boxes of 6, the single boxes, and all the boxes together. */
void pack_orders(const long long *orders, int t, struct packing *result) {
    /* TODO: your code here */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%lld", &orders[i]);
    pack_orders(orders, t, result);
    for (int i = 0; i < t; i++) {
        printf("%lld %lld %lld %lld\n", result[i].dozen, result[i].half, result[i].single, result[i].boxes);
    }
    return 0;
}
