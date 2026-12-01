#include <stdio.h>
#include <stdlib.h>

static long long *h, *w;

/* Return the biggest banner area over shops lo..hi: (lowest awning) * (total width).
   Areas reach 10^18: use long long. */
long long best_area(int lo, int hi) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    int n;
    if (scanf("%d", &n) != 1) return 0;
    w = malloc(sizeof(long long) * n);
    h = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%lld\n", best_area(0, n - 1));
    return 0;
}
