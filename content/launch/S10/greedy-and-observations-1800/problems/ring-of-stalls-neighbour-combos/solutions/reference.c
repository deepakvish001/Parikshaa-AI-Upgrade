#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total_for(int n, const int* a, long long t) {
    long long rest = a[0] - t, got = t;
    for (int i = 1; i < n; i++) {
        long long cap = i == n - 1 ? a[i] - t : a[i];
        long long x = rest < cap ? rest : cap;
        got += x;
        rest = cap - x;
    }
    return got;
}
/* Returns the largest number of combos around the ring. */
long long most_combos(int n, const int* a) {
    long long lo = 0, hi = a[0] < a[n - 1] ? a[0] : a[n - 1];
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (total_for(n, a, mid + 1) > total_for(n, a, mid)) lo = mid + 1;
        else hi = mid;
    }
    return total_for(n, a, lo);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", most_combos(n, a));
    return 0;
}
