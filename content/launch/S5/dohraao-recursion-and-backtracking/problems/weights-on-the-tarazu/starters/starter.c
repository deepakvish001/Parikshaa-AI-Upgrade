#include <stdio.h>

/* Return how many ways to place the weights (right pan, dal pan or box) so that x grams of dal balance.
   The count can pass 2^31: it is long long. */
long long count_ways(const long long *w, int n, long long x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long w[24];
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", count_ways(w, n, x));
    return 0;
}
