#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Unit i has brand[i] and price[i]. Return the smallest amount to pay. */
static int by_brand_price(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    if (x[0] != y[0]) return x[0] < y[0] ? -1 : 1;
    return (y[1] > x[1]) - (y[1] < x[1]);
}
static int high_first(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (y > x) - (y < x);
}
long long cart_total(int n, int k, int c, const int* brand, const int* price) {
    int (*unit)[2] = malloc(n * sizeof *unit);
    int* savings = malloc(n * sizeof *savings);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        unit[i][0] = brand[i];
        unit[i][1] = price[i];
        total += price[i];
    }
    qsort(unit, n, sizeof *unit, by_brand_price);
    int found = 0, place = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || unit[i][0] != unit[i - 1][0]) place = 0;
        place++;
        if (place % k == 0) savings[found++] = unit[i][1];
    }
    qsort(savings, found, sizeof *savings, high_first);
    for (int i = 0; i < found && i < c; i++) total -= savings[i];
    free(unit);
    free(savings);
    return total;
}

int main(void) {
    int n, k, c;
    if (scanf("%d %d %d", &n, &k, &c) != 3) return 0;
    int* brand = malloc(n * sizeof *brand);
    int* price = malloc(n * sizeof *price);
    for (int i = 0; i < n; i++) scanf("%d %d", &brand[i], &price[i]);
    printf("%lld\n", cart_total(n, k, c, brand, price));
    free(brand);
    free(price);
    return 0;
}
