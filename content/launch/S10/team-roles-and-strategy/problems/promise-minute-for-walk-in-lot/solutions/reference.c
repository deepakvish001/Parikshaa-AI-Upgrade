#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cut(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] > b[0]) - (a[0] < b[0]);
}

/* Writes into answer the smallest promise for each x, or -1. */
void promise_times(int n, const int* d, const int* c, int q, const int* xs, long long* answer) {
    int (*lots)[2] = malloc(n * sizeof(*lots));
    for (int i = 0; i < n; i++) {
        lots[i][0] = c[i];
        lots[i][1] = d[i];
    }
    qsort(lots, n, sizeof(*lots), by_cut);
    long long* done = malloc((n + 1) * sizeof(long long));
    long long* low = malloc((n + 1) * sizeof(long long));
    done[0] = 0;
    for (int i = 0; i < n; i++) done[i + 1] = done[i] + lots[i][1];
    low[n] = 1000000000000000000LL;
    for (int i = n - 1; i >= 0; i--) {
        long long spare = lots[i][0] - done[i + 1];
        low[i] = spare < low[i + 1] ? spare : low[i + 1];
    }
    for (int j = 0; j < q; j++) {
        if (low[0] < 0) {
            answer[j] = -1;
            continue;
        }
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (low[mid] >= xs[j]) hi = mid;
            else lo = mid + 1;
        }
        answer[j] = done[lo] + xs[j];
    }
    free(lots);
    free(done);
    free(low);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* d = malloc(n * sizeof(int));
    int* c = malloc(n * sizeof(int));
    int* xs = malloc(q * sizeof(int));
    long long* answer = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < q; i++) scanf("%d", &xs[i]);
    promise_times(n, d, c, q, xs, answer);
    for (int i = 0; i < q; i++) printf("%lld ", answer[i]);
    printf("\n");
    return 0;
}
