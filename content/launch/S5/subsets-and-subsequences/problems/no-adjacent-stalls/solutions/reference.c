#include <stdio.h>

static int n;
static long long a[30], suffix_sum[32];

/* Stalls 0..i-1 are decided; need = how much footfall is still missing to reach S. */
long long count_ways(int i, long long need) {
    /* Pruning: even taking every stall from i on (neighbours too) cannot reach S. */
    if (need > suffix_sum[i]) return 0;
    /* Base case: no stall is left (i is n, or n + 1 after picking the last stall). */
    if (i >= n) return need <= 0 ? 1 : 0;
    /* Skip stall i, or pick it and jump over its neighbour. */
    return count_ways(i + 1, need) + count_ways(i + 2, need - a[i]);
}

int main(void) {
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    /* Two extra zeros because a pick at n - 1 jumps to n + 1. */
    suffix_sum[n] = suffix_sum[n + 1] = 0;
    for (int i = n - 1; i >= 0; i--) suffix_sum[i] = suffix_sum[i + 1] + a[i];
    printf("%lld\n", count_ways(0, s));
    return 0;
}
