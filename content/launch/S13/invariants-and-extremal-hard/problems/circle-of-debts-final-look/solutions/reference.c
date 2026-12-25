#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}

static long long floor_div(long long p, long long s) {
    return p >= 0 ? p / s : -((-p + s - 1) / s);
}

/* the number of pairs i < j with values[i] < values[j] */
static long long rising_pairs(const long long* values, int n) {
    long long* sorted = (long long*)malloc(n * sizeof(long long));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    memcpy(sorted, values, n * sizeof(long long));
    qsort(sorted, n, sizeof(long long), by_value);
    long long total = 0;
    for (int k = 0; k < n; k++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] < values[k]) lo = mid + 1;
            else hi = mid;
        }
        for (int i = lo; i > 0; i &= i - 1) total += tree[i];
        for (int i = lo + 1; i <= n; i += i & -i) tree[i]++;
    }
    free(sorted);
    free(tree);
    return total;
}

/* Returns the number of moves and writes the final numbers. */
long long last_circle(int n, const int* a, long long* result) {
    long long* prefix = (long long*)malloc(n * sizeof(long long));
    long long* order = (long long*)malloc(n * sizeof(long long));
    long long* rest = (long long*)malloc(n * sizeof(long long));
    long long whole = 0;
    for (int i = 0; i < n; i++) order[i] = prefix[i] = whole += a[i];
    qsort(order, n, sizeof(long long), by_value);
    long long moves = -rising_pairs(prefix, n), quotients = 0;
    for (int i = 0; i < n; i++) {
        long long q = floor_div(order[i], whole);
        moves += q * (2 * i - n + 1);
        quotients += q;
        rest[i] = order[i] - q * whole;
    }
    moves += rising_pairs(rest, n);
    qsort(rest, n, sizeof(long long), by_value);
    long long before = 0;
    for (int j = 0; j <= n; j++) {
        long long t = j + quotients - 1;
        long long q = floor_div(t, n);
        long long value = rest[t - q * n] + q * whole;
        if (j) result[j - 1] = value - before;
        before = value;
    }
    free(prefix);
    free(order);
    free(rest);
    return moves;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    long long* result = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", last_circle(n, a, result));
    for (int i = 0; i < n; i++) printf("%lld ", result[i]);
    printf("\n");
    free(a);
    free(result);
    return 0;
}
