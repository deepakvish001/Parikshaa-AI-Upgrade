#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int first_at_least(const int* a, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Write one count into answers for each of the q ranges. price may be reordered. */
void count_in_range(int* price, int n, const int* low, const int* high, int q, int* answers) {
    qsort(price, n, sizeof(int), by_value);
    for (int i = 0; i < q; i++)
        answers[i] = first_at_least(price, n, high[i] + 1) - first_at_least(price, n, low[i]);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    int* low = (int*)malloc(q * sizeof(int));
    int* high = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &low[i], &high[i]);
    count_in_range(price, n, low, high, q, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(price);
    free(low);
    free(high);
    free(answers);
    return 0;
}
