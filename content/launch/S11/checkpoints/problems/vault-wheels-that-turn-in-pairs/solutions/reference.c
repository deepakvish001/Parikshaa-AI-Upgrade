#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total(const long long* base, int n, long long m, long long t) {
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += (base[i] + (i % 2 ? m - t : t)) % m;
    return sum;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
long long fewest_presses(int n, long long m, const long long* d) {
    long long* want = (long long*)malloc(n * sizeof(long long));
    long long* base = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) want[i] = (m - d[i]) % m;
    for (int i = 1; i < n; i++) base[i] = (want[i] - base[i - 1] + m) % m;
    if (n % 2) {
        long long k = (want[0] - base[n - 1] + m) % m;  // viz: close
        if (m % 2) return total(base, n, m, k % 2 ? (k + m) / 2 : k / 2);
        if (k % 2) return -1;
        long long a = total(base, n, m, k / 2), b = total(base, n, m, k / 2 + m / 2);
        return a < b ? a : b;
    }
    if (base[n - 1] != want[0]) return -1;
    int half = n / 2, below = 0;
    long long* up = (long long*)malloc(half * sizeof(long long));
    long long* down = (long long*)malloc(half * sizeof(long long));
    long long start = 0;
    for (int i = 0; i < n; i++) {
        (i % 2 ? down : up)[i / 2] = base[i];
        start += base[i];
    }
    qsort(up, half, sizeof(long long), by_value);
    qsort(down, half, sizeof(long long), by_value);
    long long best = start;
    for (int j = half - 1; j >= 0 && up[j] != 0; j--) {
        long long t = m - up[j];
        while (below < half && down[below] < t) below++;
        if (j == 0 || up[j - 1] != up[j]) {
            long long here = start - m * (half - j) + m * below;
            if (here < best) best = here;
        }
    }
    free(up); free(down); free(want); free(base);
    return best;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &d[i]);
    printf("%lld\n", fewest_presses(n, m, d));
    free(d);
    return 0;
}
