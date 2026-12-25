#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long value;
    int child;
} Way;

static int larger_first(const void* a, const void* b) {
    long long x = ((const Way*)a)->value, y = ((const Way*)b)->value;
    return x > y ? -1 : x < y;
}

/* par and len are indexed 1..n and used from 2. Write n times for starts 1..n to answer. */
void warning_times(int n, const int* par, const int* len, long long* answer) {
    int* start = calloc(n + 2, sizeof(int));
    int* used = calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) {
        start[v]++;
        start[par[v]]++;
    }
    for (int v = 1, total = 0; v <= n + 1; v++) {
        int degree = v <= n ? start[v] : 0;
        start[v] = total;
        total += degree;
    }
    Way* all = malloc((2 * n + 1) * sizeof(Way));
    long long* after = malloc((n + 2) * sizeof(long long));
    long long* above = calloc(n + 1, sizeof(long long));
    for (int v = n; v >= 2; v--) {
        Way* items = all + start[v];
        qsort(items, used[v], sizeof(Way), larger_first);
        long long best = 0;
        for (int i = 0; i < used[v]; i++)
            if (items[i].value + i + 1 > best) best = items[i].value + i + 1;
        Way way = {len[v] + best, v};
        all[start[par[v]] + used[par[v]]++] = way;
    }
    for (int v = 1; v <= n; v++) {
        Way* items = all + start[v];
        if (v > 1) {
            Way way = {above[v], 0};
            items[used[v]++] = way;
        }
        int m = used[v];
        qsort(items, m, sizeof(Way), larger_first);
        after[m] = 0;
        for (int i = m - 1; i >= 0; i--) {
            long long here = items[i].value + i + 1;
            after[i] = here > after[i + 1] ? here : after[i + 1];
        }
        answer[v - 1] = after[0];
        long long before = 0;
        for (int i = 0; i < m; i++) {
            int child = items[i].child;
            if (child) {
                long long rest = after[i + 1] - 1;
                above[child] = len[child] + (before > rest ? before : rest);
            }
            if (items[i].value + i + 1 > before) before = items[i].value + i + 1;
        }
    }
    free(start); free(used); free(all); free(after); free(above);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* par = calloc(n + 1, sizeof(int));
    int* len = calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &len[i]);
    long long* answer = calloc(n, sizeof(long long));
    warning_times(n, par, len, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(par); free(len); free(answer);
    return 0;
}
