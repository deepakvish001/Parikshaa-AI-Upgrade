#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

static int bigger(const int* sorted, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (sorted[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return n - lo;
}

/* Writes the two counts into *up and *down. */
void rank_moves(int n, const int* before, const int* after, int* up, int* down) {
    int* old_sorted = (int*)malloc(n * sizeof(int));
    int* new_sorted = (int*)malloc(n * sizeof(int));
    memcpy(old_sorted, before, n * sizeof(int));
    memcpy(new_sorted, after, n * sizeof(int));
    qsort(old_sorted, n, sizeof(int), by_value);
    qsort(new_sorted, n, sizeof(int), by_value);
    *up = 0;
    *down = 0;
    for (int i = 0; i < n; i++) {
        int old_rank = bigger(old_sorted, n, before[i]) + 1;
        int new_rank = bigger(new_sorted, n, after[i]) + 1;
        *up += new_rank < old_rank;
        *down += new_rank > old_rank;
    }
    free(old_sorted);
    free(new_sorted);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* before = (int*)malloc(n * sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &before[i]);
    for (int i = 0; i < n; i++) scanf("%d", &after[i]);
    int up, down;
    rank_moves(n, before, after, &up, &down);
    printf("%d %d\n", up, down);
    free(before);
    free(after);
    return 0;
}
