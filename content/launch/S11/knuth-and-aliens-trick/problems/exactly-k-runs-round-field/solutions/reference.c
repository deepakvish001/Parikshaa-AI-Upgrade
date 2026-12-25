#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long pick(long long x, long long y) { return x > y ? x : y; }

static long long solve_fee(int n, const int* a, long long fee) {
    const long long M = 65536, NEG = -(1LL << 62);
    long long cost = fee * M + 1, best;
    long long fr = 0, run = NEG;
    for (int i = 1; i < n; i++) {
        long long nf = pick(fr, run);
        run = pick(run, fr - cost) + a[i] * M;
        fr = nf;
    }
    best = pick(fr, run);
    fr = NEG;
    run = a[0] * M - cost;
    for (int i = 1; i < n; i++) {
        long long nf = pick(fr, run);
        run = pick(run, fr - cost) + a[i] * M;
        fr = nf;
    }
    best = pick(best, fr);
    long long first = a[0] * M;
    fr = NEG;
    run = NEG;
    for (int i = 1; i < n; i++) {
        long long nf = pick(pick(fr, run), first);
        run = pick(run, fr - cost) + a[i] * M;
        fr = nf;
        first += a[i] * M;
    }
    return pick(best, run);
}
/* Returns the best profit with exactly k runs on the ring a[0..n-1]. */
long long best_runs(int n, int k, const int* a) {
    const long long M = 65536;
    long long total = 0;
    for (int i = 0; i < n; i++) total += abs(a[i]);
    long long low = -total - 1, high = total + 1;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long score = solve_fee(n, a, mid);
        long long value = (score + M - 1) >> 16;
        long long runs = value * M - score;
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    long long value = (solve_fee(n, a, low) + M - 1) >> 16;
    return value + low * k;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_runs(n, k, a));
    free(a);
    return 0;
}
