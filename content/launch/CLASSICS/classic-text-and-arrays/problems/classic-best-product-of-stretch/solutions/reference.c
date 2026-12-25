#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest product of an unbroken stretch of at least one card. */
long long best_product(const int* card, int n) {
    long long high = card[0], low = card[0], best = card[0];
    for (int i = 1; i < n; i++) {
        long long x = card[i];
        long long a = high * x, b = low * x;
        high = x > a ? x : a;
        if (b > high) high = b;
        low = x < a ? x : a;
        if (b < low) low = b;
        if (high > best) best = high;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* card = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &card[i]);
    printf("%lld\n", best_product(card, n));
    free(card);
    return 0;
}
