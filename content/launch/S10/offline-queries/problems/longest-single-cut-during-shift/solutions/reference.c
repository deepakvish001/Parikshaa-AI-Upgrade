#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, value; } Row;

static int rising(const void* a, const void* b) {
    return ((const Row*)a)->key - ((const Row*)b)->key;
}

static int below(const Row* v, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid].key < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* cut i runs from starts[i] to ends[i]; shift j is ls[j]..rs[j]. Write the numbers in answer. */
void worst_cuts(int n, const int* starts, const int* ends, int q, const int* ls, const int* rs, int* answer) {
    Row* byStart = malloc(n * sizeof(Row));
    Row* byEnd = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    int* reach = calloc(n + 1, sizeof(int));
    int* early = malloc((n + 1) * sizeof(int));
    int* tree = calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) {
        byStart[i] = (Row){starts[i], ends[i]};
        byEnd[i] = (Row){ends[i], starts[i]};
    }
    for (int j = 0; j < q; j++) order[j] = (Row){ls[j], j};
    qsort(byStart, n, sizeof(Row), rising);
    qsort(byEnd, n, sizeof(Row), rising);
    qsort(order, q, sizeof(Row), rising);
    early[n] = 10000000;
    for (int i = 0; i < n; i++) reach[i + 1] = byStart[i].value > reach[i] ? byStart[i].value : reach[i];
    for (int i = n - 1; i >= 0; i--) early[i] = byEnd[i].value < early[i + 1] ? byEnd[i].value : early[i + 1];
    int used = n;
    for (int t = q - 1; t >= 0; t--) {
        int j = order[t].value, l = ls[j], r = rs[j];
        while (used > 0 && byStart[used - 1].key >= l) {
            used--;
            int e = byStart[used].value, len = e - byStart[used].key;
            for (int i = below(byEnd, n, e) + 1; i <= n; i += i & -i)
                if (tree[i] < len) tree[i] = len;
        }
        int best = 0;
        for (int i = below(byEnd, n, r + 1); i > 0; i -= i & -i)
            if (tree[i] > best) best = tree[i];
        int high = reach[below(byStart, n, l + 1)];
        int left = (high < r ? high : r) - l;
        int low = early[below(byEnd, n, r)];
        int right = r - (low > l ? low : l);
        if (left > best) best = left;
        if (right > best) best = right;
        answer[j] = best;
    }
    free(byStart); free(byEnd); free(order); free(reach); free(early); free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* starts = malloc(n * sizeof(int));
    int* ends = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &starts[i], &ends[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ls[i], &rs[i]);
    worst_cuts(n, starts, ends, q, ls, rs, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
