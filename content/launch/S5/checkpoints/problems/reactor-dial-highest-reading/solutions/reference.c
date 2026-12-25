#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static long long* remainders(const int* power, int from, int to, long long m) {
    long long* sums = malloc(((size_t)1 << (to - from)) * sizeof(long long));
    int size = 1;
    sums[0] = 0;
    for (int i = from; i < to; i++) {
        for (int j = 0; j < size; j++) sums[size + j] = (sums[j] + power[i]) % m;
        size *= 2;
    }
    return sums;
}

/* Returns the largest value of (sum of a chosen set) modulo m. */
long long best_reading(int n, const int* power, long long m) {
    int half = n / 2, size = 1 << (n - n / 2);
    long long* first = remainders(power, 0, half, m);
    long long* second = remainders(power, half, n, m);
    qsort(second, size, sizeof(long long), by_value);
    long long best = 0;
    for (int i = 0; i < (1 << half); i++) {
        long long a = first[i];
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (second[mid] < m - a) low = mid + 1;
            else high = mid;
        }
        if (a + second[low - 1] > best) best = a + second[low - 1];
    }
    free(first);
    free(second);
    return best;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    int power[40];
    for (int i = 0; i < n; i++) scanf("%d", &power[i]);
    printf("%lld\n", best_reading(n, power, m));
    return 0;
}
