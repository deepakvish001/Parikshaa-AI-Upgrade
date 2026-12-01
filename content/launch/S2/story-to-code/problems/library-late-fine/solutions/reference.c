#include <stdio.h>

static long long days[20000], price[20000], fines[20000];

long long fine_of(long long d, long long p) {
    /* Each late day pays the rate of its own slab: days 1-7 pay 2, days 8-30 pay 5, later days pay 10. */
    long long raw;
    if (d <= 7) raw = 2 * d;
    else if (d <= 30) raw = 2 * 7 + 5 * (d - 7);
    else raw = 2 * 7 + 5 * 23 + 10 * (d - 30);
    /* The fine is never more than the price of the book. */
    return raw <= p ? raw : p;
}

void late_fines(const long long *days, const long long *price, int q, long long *fines) {
    for (int i = 0; i < q; i++) fines[i] = fine_of(days[i], price[i]);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%lld %lld", &days[i], &price[i]);
    late_fines(days, price, q, fines);
    for (int i = 0; i < q; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", fines[i]);
    }
    putchar('\n');
    return 0;
}
