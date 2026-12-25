#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long quality, cards;
} Row;

static int higher_first(const void* a, const void* b) {
    long long x = ((const Row*)a)->quality, y = ((const Row*)b)->quality;
    return (x < y) - (x > y);
}

/* w[i] cards have quality v[i]. For each of the q costs writes the best expected gain as num[j] / den[j] in lowest terms. */
void best_gains(int m, const long long* v, const long long* w, int q, const long long* costs, long long* num, long long* den) {
    Row* rows = (Row*)malloc(m * sizeof(Row));
    for (int i = 0; i < m; i++) {
        rows[i].quality = v[i];
        rows[i].cards = w[i];
    }
    qsort(rows, m, sizeof(Row), higher_first);
    long long* cnt = (long long*)calloc(m + 1, sizeof(long long));
    long long* total = (long long*)calloc(m + 1, sizeof(long long));
    long long* needed = (long long*)calloc(m, sizeof(long long));
    for (int i = 0; i < m; i++) {
        needed[i] = total[i] - rows[i].quality * cnt[i];
        cnt[i + 1] = cnt[i] + rows[i].cards;
        total[i + 1] = total[i] + rows[i].quality * rows[i].cards;
    }
    for (int j = 0; j < q; j++) {
        long long budget = costs[j] * cnt[m];
        int low = 0, high = m;
        while (high - low > 1) {
            int mid = (low + high) / 2;
            if (needed[mid] <= budget) low = mid;
            else high = mid;
        }
        long long top = total[high] - budget, bottom = cnt[high];
        long long x = llabs(top), y = bottom;
        while (y) {
            long long r = x % y;
            x = y;
            y = r;
        }
        num[j] = top / x;
        den[j] = bottom / x;
    }
    free(rows);
    free(cnt);
    free(total);
    free(needed);
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    long long* v = (long long*)malloc(m * sizeof(long long));
    long long* w = (long long*)malloc(m * sizeof(long long));
    long long* costs = (long long*)malloc(q * sizeof(long long));
    long long* num = (long long*)malloc(q * sizeof(long long));
    long long* den = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld %lld", &v[i], &w[i]);
    for (int j = 0; j < q; j++) scanf("%lld", &costs[j]);
    best_gains(m, v, w, q, costs, num, den);
    for (int j = 0; j < q; j++) printf("%lld %lld\n", num[j], den[j]);
    free(v);
    free(w);
    free(costs);
    free(num);
    free(den);
    return 0;
}
