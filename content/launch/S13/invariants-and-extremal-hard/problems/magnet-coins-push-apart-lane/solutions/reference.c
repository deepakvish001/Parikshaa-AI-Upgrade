#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long lo, hi;
} Pair;

static int by_square(const void* p, const void* q) {
    long long a = ((const Pair*)p)->lo, b = ((const Pair*)q)->lo;
    return (a > b) - (a < b);
}

/* a[i] coins lie on square x[i]. Returns the number of pushes. */
long long total_pushes(int n, const int* x, const int* a) {
    const long long FAR_AWAY = 4000000000LL;
    Pair* piles = (Pair*)malloc(n * sizeof(Pair));
    int size = 2 * n + 5;
    for (int i = 0; i < n; i++) {
        piles[i].lo = x[i];
        piles[i].hi = a[i];
        size += 2 * a[i];
    }
    qsort(piles, n, sizeof(Pair), by_square);
    /* empty squares as segments: left of the current square, and from it to the right; the nearest is on top */
    Pair* left = (Pair*)malloc(size * sizeof(Pair));
    Pair* right = (Pair*)malloc(size * sizeof(Pair));
    int lt = 0, rt = 0;
    left[lt++] = (Pair){-FAR_AWAY, piles[0].lo - 1};
    right[rt++] = (Pair){piles[0].lo, FAR_AWAY};
    long long pushes = 0;
    for (int i = 0; i < n; i++) {
        long long at = piles[i].lo;
        while (right[rt - 1].lo < at) {
            Pair top = right[--rt];
            if (top.hi < at) {
                left[lt++] = top;
            } else {
                left[lt++] = (Pair){top.lo, at - 1};
                right[rt++] = (Pair){at, top.hi};
            }
        }
        for (long long c = 0; c < piles[i].hi; c++) {
            long long r = right[rt - 1].lo++;
            if (right[rt - 1].lo > right[rt - 1].hi) rt--;
            if (r == at) continue;
            long long l = left[lt - 1].hi--;
            if (left[lt - 1].lo > left[lt - 1].hi) lt--;
            pushes += (at - l) * (r - at);
            long long hole = l + r - at;
            if (hole < at) left[lt++] = (Pair){hole, hole};
            else right[rt++] = (Pair){hole, hole};
        }
    }
    free(piles);
    free(left);
    free(right);
    return pushes;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &a[i]);
    printf("%lld\n", total_pushes(n, x, a));
    free(x);
    free(a);
    return 0;
}
