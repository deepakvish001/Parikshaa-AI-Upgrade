#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the largest number of parcels that can have the same weight. */
int most_equal(int n, int* w, long long k) {
    qsort(w, (size_t)n, sizeof(int), by_value);
    int left = 0, best = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        total += w[right];
        while ((long long)w[right] * (right - left + 1) - total > k) {
            total -= w[left];
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    return best;
}

static int weights[100005];

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    printf("%d\n", most_equal(n, weights, k));
    return 0;
}
