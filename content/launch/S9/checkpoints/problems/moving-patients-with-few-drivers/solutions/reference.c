#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_size(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a < b) - (a > b);
}

/* Returns the smallest number of minutes in which p patients can be moved. */
long long fewest_minutes(int n, int m, long long p, const int* c, const int* t) {
    int quickest = t[0];
    for (int i = 1; i < n; i++)
        if (t[i] < quickest) quickest = t[i];
    long long low = 1, high = p * quickest;
    long long* gains = malloc((size_t)n * sizeof(long long));
    while (low < high) {
        long long mid = low + (high - low) / 2;
        for (int i = 0; i < n; i++) {
            long long g = c[i] * (mid / t[i]);
            gains[i] = g < p ? g : p;
        }
        qsort(gains, (size_t)n, sizeof(long long), by_size);
        long long moved = 0;
        for (int i = 0; i < m; i++) moved += gains[i];
        if (moved >= p) high = mid;
        else low = mid + 1;
    }
    free(gains);
    return low;
}

int main(void) {
    int n, m;
    long long p;
    if (scanf("%d %d %lld", &n, &m, &p) != 3) return 0;
    int* c = malloc((size_t)n * sizeof(int));
    int* t = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &c[i], &t[i]);
    printf("%lld\n", fewest_minutes(n, m, p, c, t));
    free(c);
    free(t);
    return 0;
}
