#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct spot {
    long long rem;
    int at;
};

static int by_rem_then_place(const void* x, const void* y) {
    const struct spot* a = (const struct spot*)x;
    const struct spot* b = (const struct spot*)y;
    if (a->rem != b->rem) return a->rem < b->rem ? -1 : 1;
    return a->at - b->at;
}

static int spots_before(const struct spot* v, int size, long long rem, int at) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid].rem < rem || (v[mid].rem == rem && v[mid].at < at)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Return the number of rides with a total divisible by k. */
long long count_rides(long long k, const int* c, int n) {
    struct spot* v = (struct spot*)malloc((2 * n + 1) * sizeof(struct spot));
    long long* pre = (long long*)calloc(2 * n + 1, sizeof(long long));
    for (int j = 0; j < 2 * n; j++) pre[j + 1] = ((pre[j] + c[j % n]) % k + k) % k;
    for (int j = 0; j <= 2 * n; j++) {
        v[j].rem = pre[j];
        v[j].at = j;
    }
    qsort(v, 2 * n + 1, sizeof(struct spot), by_rem_then_place);
    long long rides = 0;
    for (int s = 0; s < n; s++) {
        rides += spots_before(v, 2 * n + 1, pre[s], s + n + 1) - spots_before(v, 2 * n + 1, pre[s], s + 1);
    }
    free(v);
    free(pre);
    return rides;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_rides(k, c, n));
    free(c);
    return 0;
}
