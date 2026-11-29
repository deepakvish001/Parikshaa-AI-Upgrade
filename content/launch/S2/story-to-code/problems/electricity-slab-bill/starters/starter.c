#include <stdio.h>

static long long units[50000], bills[50000];

/* Return the bill for u units: 50 fixed, units 1-100 at 3, 101-300 at 5, the rest at 8. */
long long bill_for(long long u) {
    /* TODO: your code here */
    return 0;
}

/* Fill bills with the bill of every meter, in the same order. */
void all_bills(const long long *units, int n, long long *bills) {
    /* TODO: your code here */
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
