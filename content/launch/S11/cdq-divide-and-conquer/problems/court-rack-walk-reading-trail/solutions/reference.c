#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE (-(1LL << 60))
static const int *V, *R;
static const int* W;
static long long C;
static int K;
static int* pos;
static long long *total, *low, *high;

static int by_claim(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return V[x] != V[y] ? V[x] - V[y] : x - y;
}

static int by_int(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

static void solve(int lo, int hi) {
    if (hi - lo == 1) return;
    int mid = (lo + hi) / 2;
    solve(lo, mid);
    int* order = (int*)malloc((hi - lo) * sizeof(int));
    for (int i = lo; i < hi; i++) order[i - lo] = i;
    qsort(order, mid - lo, sizeof(int), by_claim);
    qsort(order + mid - lo, hi - mid, sizeof(int), by_claim);
    int p = 0;
    for (int q = mid - lo; q < hi - lo; q++) {
        int i = order[q];
        for (; p < mid - lo && V[order[p]] <= V[i]; p++) {
            int j = order[p];
            long long up = total[j] + C * R[j], down = total[j] - C * R[j];
            for (int x = pos[j]; x < K; x += x & -x)
                if (up > low[x]) low[x] = up;
            for (int x = K - pos[j]; x < K; x += x & -x)
                if (down > high[x]) high[x] = down;
        }
        long long a = NONE, b = NONE;
        for (int x = pos[i]; x; x &= x - 1)
            if (low[x] > a) a = low[x];
        for (int x = K - pos[i]; x; x &= x - 1)
            if (high[x] > b) b = high[x];
        long long s = a - C * R[i], t = b + C * R[i];
        long long cand = W[i] + (s > t ? s : t);
        if (cand > total[i]) total[i] = cand;
    }
    for (int q = 0; q < p; q++) {
        for (int x = pos[order[q]]; x < K; x += x & -x) low[x] = NONE;
        for (int x = K - pos[order[q]]; x < K; x += x & -x) high[x] = NONE;
    }
    free(order);
    solve(mid, hi);
}
/* v, r, w: claim value, rack and marks of each file, in register order. */
long long best_trail(int n, const int* v, const int* r, const int* w, int c) {
    V = v;
    R = r;
    W = w;
    C = c;
    int* racks = (int*)malloc(n * sizeof(int));
    memcpy(racks, r, n * sizeof(int));
    qsort(racks, n, sizeof(int), by_int);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || racks[m - 1] != racks[i]) racks[m++] = racks[i];
    K = m + 1;
    pos = (int*)malloc(n * sizeof(int));
    total = (long long*)malloc(n * sizeof(long long));
    low = (long long*)malloc(K * sizeof(long long));
    high = (long long*)malloc(K * sizeof(long long));
    for (int i = 0; i < K; i++) low[i] = high[i] = NONE;
    for (int i = 0; i < n; i++) {
        int* at = (int*)bsearch(&r[i], racks, m, sizeof(int), by_int);
        pos[i] = (int)(at - racks) + 1;
        total[i] = w[i];
    }
    solve(0, n);
    long long best = 0;
    for (int i = 0; i < n; i++)
        if (total[i] > best) best = total[i];
    free(racks); free(pos); free(total); free(low); free(high);
    return best;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* v = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &v[i], &r[i], &w[i]);
    printf("%lld\n", best_trail(n, v, r, w, c));
    free(v); free(r); free(w);
    return 0;
}
