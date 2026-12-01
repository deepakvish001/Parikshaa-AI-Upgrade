#include <stdio.h>

struct packing {
    long long dozen;
    long long half;
    long long single;
    long long boxes;
};

static long long orders[10000];
static struct packing result[10000];

/* Big boxes first: as many boxes of 12 as fit, then one box of 6 if 6 are left,
   then the last 0 to 5 sweets go into single boxes. n can be 10^18: long long. */
void pack_orders(const long long *orders, int t, struct packing *result) {
    for (int i = 0; i < t; i++) {
        long long n = orders[i];
        long long rest = n % 12;
        result[i].dozen = n / 12;
        result[i].half = rest / 6;
        result[i].single = rest % 6;
        result[i].boxes = result[i].dozen + result[i].half + result[i].single;
    }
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
