#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

void plan_reading(long long limit, int n, const int* read, const int* solve, long long best[3]) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    int* rank = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = solve[i] * 100000LL + i;
    qsort(order, n, sizeof(long long), by_value);
    for (int i = 0; i < n; i++) rank[order[i] % 100000] = i;
    int size = 1;
    while (size < n) size *= 2;
    long long* cnt = (long long*)calloc(2 * size, sizeof(long long));
    long long* total = (long long*)calloc(2 * size, sizeof(long long));
    long long* pen = (long long*)calloc(2 * size, sizeof(long long));
    best[0] = best[1] = best[2] = 0;
    long long clock = 0;
    for (int k = 1; k <= n; k++) {
        clock += read[k - 1];
        int v = size + rank[k - 1];
        cnt[v] = 1;
        total[v] = pen[v] = solve[k - 1];
        for (v /= 2; v; v /= 2) {
            int a = 2 * v, b = a + 1;
            cnt[v] = cnt[a] + cnt[b];
            total[v] = total[a] + total[b];
            pen[v] = pen[a] + pen[b] + total[a] * cnt[b];
        }
        long long left = limit - clock, count = 0, used = 0, cost = 0;
        if (left < 0) break;
        v = 1;
        while (v < size) {
            v *= 2;
            if (used + total[v] <= left) {
                cost += pen[v] + used * cnt[v];
                count += cnt[v];
                used += total[v];
                v++;
            }
        }
        if (used + total[v] <= left) {
            cost += pen[v] + used * cnt[v];
            count += cnt[v];
        }
        cost += count * clock;
        if (count && (count > best[0] || (count == best[0] && cost < best[1]))) {
            best[0] = count;
            best[1] = cost;
            best[2] = k;
        }
    }
    free(order);
    free(rank);
    free(cnt);
    free(total);
    free(pen);
}

int main(void) {
    int n;
    long long limit, best[3];
    if (scanf("%d %lld", &n, &limit) != 2) return 0;
    int* read = (int*)malloc(n * sizeof(int));
    int* solve = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &read[i], &solve[i]);
    plan_reading(limit, n, read, solve, best);
    printf("%lld %lld %lld\n", best[0], best[1], best[2]);
    return 0;
}
