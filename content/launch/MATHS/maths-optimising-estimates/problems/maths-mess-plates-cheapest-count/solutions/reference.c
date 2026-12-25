#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Returns x and writes the cost. */
long long best_plates(int n, long long r, const long long* d, const long long* s, const long long* w, long long* best_cost) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++)
        if (d[i] > high) high = d[i];
    while (low < high) {
        long long mid = (low + high) / 2;
        long long change = r * (2 * mid + 1);
        for (int i = 0; i < n; i++) change += d[i] <= mid ? w[i] : -s[i];
        if (change >= 0)
            high = mid;
        else
            low = mid + 1;
    }
    long long cost = r * low * low;
    for (int i = 0; i < n; i++) cost += d[i] > low ? s[i] * (d[i] - low) : w[i] * (low - d[i]);
    *best_cost = cost;
    return low;
}

int main(void) {
    int n;
    long long r;
    if (scanf("%d %lld", &n, &r) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* s = (long long*)malloc(n * sizeof(long long));
    long long* w = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &d[i], &s[i], &w[i]);
    long long cost;
    long long x = best_plates(n, r, d, s, w, &cost);
    printf("%lld %lld\n", x, cost);
    free(d);
    free(s);
    free(w);
    return 0;
}
