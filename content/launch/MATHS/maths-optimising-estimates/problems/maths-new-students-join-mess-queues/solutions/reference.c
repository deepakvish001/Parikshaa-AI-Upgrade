#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] students stand at counter i, at most c[i] fit. Returns the smallest sum of turn numbers or -1. */
long long total_turns(int n, long long k, const long long* a, const long long* c) {
    long long room = 0, high = 0, low = 0;
    for (int i = 0; i < n; i++) {
        room += c[i] - a[i];
        if (c[i] > high) high = c[i];
    }
    if (room < k) return -1;
    while (low < high) {
        long long mid = (low + high + 1) / 2, need = 0;
        for (int i = 0; i < n; i++) {
            long long top = a[i] > mid ? a[i] : mid;
            if (top > c[i]) top = c[i];
            need += top - a[i];
        }
        if (need <= k)
            low = mid;
        else
            high = mid - 1;
    }
    long long total = 0, used = 0;
    for (int i = 0; i < n; i++) {
        long long top = a[i] > low ? a[i] : low;
        if (top > c[i]) top = c[i];
        used += top - a[i];
        total += top * (top + 1) / 2 - a[i] * (a[i] + 1) / 2;
    }
    return total + (k - used) * (low + 1);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* c = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    printf("%lld\n", total_turns(n, k, a, c));
    free(a);
    free(c);
    return 0;
}
