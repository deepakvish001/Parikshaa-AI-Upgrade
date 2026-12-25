#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest hour by which all parcels can be delivered, or -1. */
long long earliest_hour(int n, int m, const long long* s, const long long* a, const int* p) {
    static long long need[1 << 16], trips[1 << 16];
    for (int i = 0; i < n; i++) {
        if (p[i] == 0) return -1;
        need[p[i]]++;
    }
    for (int j = 0; j < m; j++)
        for (int group = 0; group < (1 << m); group++)
            if (group >> j & 1) need[group] += need[group ^ (1 << j)];
    long long latest = 0, slowest = 0;
    for (int j = 0; j < m; j++) {
        if (a[j] > latest) latest = a[j];
        if (s[j] > slowest) slowest = s[j];
    }
    long long low = 0, high = latest + n * slowest;
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int j = 0; j < m; j++) {
            long long own = mid > a[j] ? (mid - a[j]) / s[j] : 0;
            for (int group = 0; group < (1 << j); group++) trips[group | (1 << j)] = trips[group] + own;
        }
        int fits = 1;
        for (int group = 0; group < (1 << m) && fits; group++) fits = trips[group] >= need[group];
        if (fits) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    static int p[100000];
    int n, m;
    long long s[16], a[16];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) scanf("%lld %lld", &s[j], &a[j]);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", earliest_hour(n, m, s, a, p));
    return 0;
}
