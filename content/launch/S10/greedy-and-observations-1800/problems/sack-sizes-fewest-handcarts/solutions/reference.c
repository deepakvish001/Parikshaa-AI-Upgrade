#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int bigger_first(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return (p < q) - (p > q);
}

/* cnt[j] sacks weigh 2^j kg. Writes one answer for each plan into answers. */
void fewest_carts(int n, int k, int q, const int* cap, const int* cnt, const int* trips, int* answers) {
    int* order = (int*)malloc(n * sizeof(int));
    memcpy(order, cap, n * sizeof(int));
    qsort(order, n, sizeof(int), bigger_first);
    long long* spaces = (long long*)calloc((size_t)k * (n + 1), sizeof(long long));
    long long demand[31];
    long long total = 0;
    for (int j = k - 1; j >= 0; j--) {
        total = total * 2 + cnt[j];
        demand[j] = total;
        long long* row = spaces + (size_t)j * (n + 1);
        for (int i = 0; i < n; i++) row[i + 1] = row[i] + (order[i] >> j);
    }
    for (int p = 0; p < q; p++) {
        int limit = trips[p];
        int hired = 0;
        for (int j = k - 1; j >= 0; j--) {
            long long need = (demand[j] + limit - 1) / limit;
            const long long* row = spaces + (size_t)j * (n + 1);
            if (hired <= n && row[hired] < need) {
                int low = hired + 1, high = n + 1;
                while (low < high) {
                    int mid = (low + high) / 2;
                    if (row[mid] >= need) high = mid;
                    else low = mid + 1;
                }
                hired = low;
            }
        }
        answers[p] = hired <= n ? hired : -1;
    }
    free(order);
    free(spaces);
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* cap = (int*)malloc(n * sizeof(int));
    int* cnt = (int*)malloc(k * sizeof(int));
    int* trips = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cap[i]);
    for (int i = 0; i < k; i++) scanf("%d", &cnt[i]);
    for (int i = 0; i < q; i++) scanf("%d", &trips[i]);
    fewest_carts(n, k, q, cap, cnt, trips, answers);
    for (int i = 0; i < q; i++) printf(i ? " %d" : "%d", answers[i]);
    printf("\n");
    return 0;
}
