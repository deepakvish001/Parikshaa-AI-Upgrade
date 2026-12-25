#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A small open-addressing map from a top total to its count on the current path. */
#define CAP (1 << 18)
static long long keys[CAP];
static int cnts[CAP];
static char used[CAP];

static int slot(long long key) {
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    int i = (int)(h >> 46);
    while (used[i] && keys[i] != key) i = (i + 1) & (CAP - 1);
    used[i] = 1;
    keys[i] = key;
    return i;
}

/* Arrays use places 1..n. Returns the number of downward paths with total k. */
long long count_paths(int n, const int* val, const int* lc, const int* rc, long long k) {
    int* st = (int*)malloc((size_t)(3 * n + 3) * sizeof(int));
    long long* sums = (long long*)malloc((size_t)(3 * n + 3) * sizeof(long long));
    int top = 0;
    long long found = 0;
    cnts[slot(0)] = 1;
    st[top] = 1;
    sums[top++] = 0;
    while (top > 0) {
        int v = st[--top];
        long long s = sums[top];
        if (v < 0) {
            cnts[slot(s)]--;
            continue;
        }
        s += val[v];
        found += cnts[slot(s - k)];
        cnts[slot(s)]++;
        st[top] = -v;
        sums[top++] = s;
        if (rc[v]) {
            st[top] = rc[v];
            sums[top++] = s;
        }
        if (lc[v]) {
            st[top] = lc[v];
            sums[top++] = s;
        }
    }
    free(st);
    free(sums);
    return found;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* val = (int*)calloc((size_t)n + 1, sizeof(int));
    int* lc = (int*)calloc((size_t)n + 1, sizeof(int));
    int* rc = (int*)calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d %d %d", &val[i], &lc[i], &rc[i]) != 3) return 0;
    }
    printf("%lld\n", count_paths(n, val, lc, rc, k));
    return 0;
}
