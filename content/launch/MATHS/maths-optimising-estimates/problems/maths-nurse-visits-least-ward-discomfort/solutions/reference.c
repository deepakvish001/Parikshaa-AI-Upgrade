#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_discomfort(int n, long long B, const long long* a, const long long* d) {
    long long low = 1, high = 1;
    for (int i = 0; i < n; i++) {
        long long v = a[i] * (2 * d[i] - 1) + 1;
        if (v > high) high = v;
    }
    while (low < high) {
        long long g = (low + high) / 2;
        long long used = 0;
        for (int i = 0; i < n; i++) {
            long long keep = (g + a[i] - 1) / a[i] / 2;
            if (keep < d[i]) used += d[i] - keep;
        }
        if (used <= B) high = g;
        else low = g + 1;
    }
    long long used = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long keep = (low + a[i] - 1) / a[i] / 2;
        if (keep > d[i]) keep = d[i];
        used += d[i] - keep;
        total += a[i] * keep * keep;
    }
    return total - (B - used) * (low - 1);
}

int main(void) {
    int n;
    long long B;
    if (scanf("%d %lld", &n, &B) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) if (scanf("%lld", &a[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%lld", &d[i]) != 1) return 0;
    printf("%lld\n", least_discomfort(n, B, a, d));
    free(a);
    free(d);
    return 0;
}
