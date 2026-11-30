#include <stdio.h>

static long long units[50000], bills[50000];

/* The fixed 50, then each slab charges only the units that fall inside it.
   8 * 10^9 does not fit in an int, so the bill is a long long. */
long long bill_for(long long u) {
    long long bill = 50;
    bill += 3 * (u < 100 ? u : 100);
    if (u > 100) bill += 5 * ((u < 300 ? u : 300) - 100);
    if (u > 300) bill += 8 * (u - 300);
    return bill;
}

void all_bills(const long long *units, int n, long long *bills) {
    for (int i = 0; i < n; i++) bills[i] = bill_for(units[i]);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &units[i]);
    all_bills(units, n, bills);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", bills[i]);
    }
    putchar('\n');
    return 0;
}
