#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* Returns the worst rank possible when at most k pending deals are confirmed. */
int worst_rank(int s, long long p, int k, int m, const int* solved, const long long* pen, const int* start, int* add) {
    int* needs = malloc(m * sizeof(int));
    int count = 0;
    for (int i = 0; i < m; i++) {
        int size = start[i + 1] - start[i];
        int x = s > solved[i] ? s - solved[i] : 0;
        if (x > size) continue;
        int* smallest = add + start[i];
        qsort(smallest, size, sizeof(int), by_value);
        long long cost = pen[i];
        for (int j = 0; j < x; j++) cost += smallest[j];
        if (solved[i] + x == s && cost >= p) x++;
        if (x <= size) needs[count++] = x;
    }
    qsort(needs, count, sizeof(int), by_value);
    int rank = 1;
    for (int i = 0; i < count; i++) {
        if (needs[i] > k) break;
        k -= needs[i];
        rank++;
    }
    free(needs);
    return rank;
}

int main(void) {
    int m, s, k;
    long long p;
    if (scanf("%d %d %lld %d", &m, &s, &p, &k) != 4) return 0;
    int* solved = malloc(m * sizeof(int));
    long long* pen = malloc(m * sizeof(long long));
    int* start = malloc((m + 1) * sizeof(int));
    int* add = malloc(50000 * sizeof(int));
    start[0] = 0;
    for (int i = 0; i < m; i++) {
        int c;
        scanf("%d %lld %d", &solved[i], &pen[i], &c);
        start[i + 1] = start[i] + c;
        for (int j = start[i]; j < start[i + 1]; j++) scanf("%d", &add[j]);
    }
    printf("%d\n", worst_rank(s, p, k, m, solved, pen, start, add));
    return 0;
}
