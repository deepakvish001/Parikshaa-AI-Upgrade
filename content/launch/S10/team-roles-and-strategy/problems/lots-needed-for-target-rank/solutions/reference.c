#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int lots;
    long long pen;
} Row;

static int by_row(const void* x, const void* y) {
    const Row* a = x;
    const Row* b = y;
    if (a->lots != b->lots) return a->lots > b->lots ? -1 : 1;
    return (a->pen > b->pen) - (a->pen < b->pen);
}

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* Writes into answer, for each target rank, the fewest further lots needed, or -1. */
void lots_needed(int s, long long p, long long t, long long e, int n, int* d, int m, const int* solved, const long long* pen, int q, const int* targets, int* answer) {
    Row* table = malloc(m * sizeof(Row));
    for (int j = 0; j < m; j++) {
        table[j].lots = solved[j];
        table[j].pen = pen[j];
    }
    qsort(table, m, sizeof(Row), by_row);
    qsort(d, n, sizeof(int), by_value);
    int* ranks = malloc((n + 1) * sizeof(int));
    long long clock = t, penalty = p;
    int have = s, k = 0, size = 0;
    while (1) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (table[mid].lots > have || (table[mid].lots == have && table[mid].pen < penalty)) lo = mid + 1;
            else hi = mid;
        }
        ranks[size++] = 1 + lo;
        if (k == n || clock + d[k] > e) break;
        clock += d[k];
        penalty += clock;
        have++;
        k++;
    }
    for (int i = 0; i < q; i++) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ranks[mid] <= targets[i]) hi = mid;
            else lo = mid + 1;
        }
        answer[i] = lo < size ? lo : -1;
    }
    free(table);
    free(ranks);
}

int main(void) {
    int n, m, q, s;
    long long p, t, e;
    if (scanf("%d %d %d %d %lld %lld %lld", &n, &m, &q, &s, &p, &t, &e) != 7) return 0;
    int* d = malloc(n * sizeof(int));
    int* solved = malloc(m * sizeof(int));
    long long* pen = malloc(m * sizeof(long long));
    int* targets = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int j = 0; j < m; j++) scanf("%d %lld", &solved[j], &pen[j]);
    for (int i = 0; i < q; i++) scanf("%d", &targets[i]);
    lots_needed(s, p, t, e, n, d, m, solved, pen, q, targets, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
