#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, value; } Row;

static int falling(const void* a, const void* b) {
    return ((const Row*)b)->key - ((const Row*)a)->key;
}

static int rising(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int countUpTo(const int* v, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* cut i runs from starts[i] to ends[i]; window j is ls[j]..rs[j]. Write the counts in answer. */
void nested_pairs(int n, const int* starts, const int* ends, int q, const int* ls, const int* rs, long long* answer) {
    int* sortedEnds = malloc(n * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    long long* pairs = calloc(n + 1, sizeof(long long));
    Row* cuts = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    for (int i = 0; i < n; i++) {
        sortedEnds[i] = ends[i];
        cuts[i] = (Row){starts[i], ends[i]};
    }
    for (int j = 0; j < q; j++) order[j] = (Row){ls[j], j};
    qsort(sortedEnds, n, sizeof(int), rising);
    qsort(cuts, n, sizeof(Row), falling);
    qsort(order, q, sizeof(Row), falling);
    int used = 0;
    for (int t = 0; t < q; t++) {
        int j = order[t].value;
        while (used < n && cuts[used].key >= ls[j]) {
            int pos = countUpTo(sortedEnds, n, cuts[used].value);
            int inner = 0;
            for (int i = pos - 1; i > 0; i -= i & -i) inner += seen[i];
            for (int i = pos; i <= n; i += i & -i) {
                seen[i] += 1;
                pairs[i] += inner;
            }
            used++;
        }
        long long total = 0;
        for (int i = countUpTo(sortedEnds, n, rs[j]); i > 0; i -= i & -i) total += pairs[i];
        answer[j] = total;
    }
    free(sortedEnds); free(seen); free(pairs); free(cuts); free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* starts = malloc(n * sizeof(int));
    int* ends = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    long long* answer = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &starts[i], &ends[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ls[i], &rs[i]);
    nested_pairs(n, starts, ends, q, ls, rs, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
