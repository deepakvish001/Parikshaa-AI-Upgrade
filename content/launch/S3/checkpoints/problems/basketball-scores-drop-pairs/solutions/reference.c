#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* First place in the sorted array whose value is at least target. */
static int first_at_least(const int* sorted, int n, long long target) {
    int low = 0, high = n;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sorted[mid] < target) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Returns the number of pairs i < j with score[i] - score[j] == k. */
long long count_drops(int n, int k, const int* score) {
    int* sorted = (int*)malloc(n * sizeof(int));
    int* seen = (int*)calloc(n, sizeof(int));
    memcpy(sorted, score, n * sizeof(int));
    qsort(sorted, n, sizeof(int), by_value);
    long long total = 0;
    for (int j = 0; j < n; j++) {
        long long wanted = (long long)score[j] + k;
        int at = first_at_least(sorted, n, wanted);
        if (at < n && sorted[at] == wanted) total += seen[at];
        seen[first_at_least(sorted, n, score[j])]++;
    }
    free(sorted);
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    printf("%lld\n", count_drops(n, k, score));
    free(score);
    return 0;
}
