#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* readings[0] belongs to house 1. Returns the first house and writes the count of pairs. */
int calmest_block(int n, int k, const int* readings, long long* count_of_pairs) {
    int* values = (int*)malloc(n * sizeof(int));
    int* rank = (int*)malloc(n * sizeof(int));
    int size = 0;
    memcpy(values, readings, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    for (int i = 0; i < n; i++)
        if (size == 0 || values[i] != values[size - 1]) values[size++] = values[i];
    int* tree = (int*)calloc(size + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = size - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (values[mid] < readings[i]) lo = mid + 1;
            else hi = mid;
        }
        rank[i] = lo + 1;
    }
    long long pairs = 0, best = -1;
    int start = 1;
    for (int i = 0; i < n; i++) {
        int inside = i < k - 1 ? i : k - 1;
        if (i >= k) {
            int old = rank[i - k];
            for (int at = old; at <= size; at += at & -at) tree[at]--;
            for (int at = old - 1; at > 0; at -= at & -at) pairs -= tree[at];
        }
        pairs += inside;
        for (int at = rank[i]; at > 0; at -= at & -at) pairs -= tree[at];
        for (int at = rank[i]; at <= size; at += at & -at) tree[at]++;
        if (i >= k - 1 && (best < 0 || pairs < best)) {
            best = pairs;
            start = i - k + 2;
        }
    }
    *count_of_pairs = best;
    free(values);
    free(rank);
    free(tree);
    return start;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* readings = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &readings[i]);
    long long pairs;
    int start = calmest_block(n, k, readings, &pairs);
    printf("%d %lld\n", start, pairs);
    return 0;
}
