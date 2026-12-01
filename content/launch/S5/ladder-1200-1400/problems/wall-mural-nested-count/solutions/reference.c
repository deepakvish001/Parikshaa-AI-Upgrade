#include <stdio.h>
#include <stdlib.h>

static long long *L, *R;

/* Sort by left end; on the same left end, the longer mural (bigger r) first. */
static int by_left(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    if (L[a] != L[b]) return L[a] < L[b] ? -1 : 1;
    if (R[a] != R[b]) return R[a] > R[b] ? -1 : 1;
    return 0;
}

/* Sort pos[lo, hi) by right end rs[...]. For every mural p in the left half, add to cnt[p]
   how many murals of the right half (later in the l-order) have a right end <= rs[p]. */
static void merge_count(const long long *rs, int *pos, int *tmp, int *cnt, int lo, int hi) {
    if (hi - lo <= 1) return;
    int mid = (lo + hi) / 2;
    merge_count(rs, pos, tmp, cnt, lo, mid);
    merge_count(rs, pos, tmp, cnt, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid) {
        if (j < hi && rs[pos[j]] <= rs[pos[i]]) {
            tmp[k] = pos[j];
            j++;
        } else {
            int p = pos[i];
            cnt[p] += j - mid;
            tmp[k] = p;
            i++;
        }
        k++;
    }
    while (j < hi) tmp[k++] = pos[j++];
    for (int q = lo; q < hi; q++) pos[q] = tmp[q];
}

/* ans[i] = how many other murals lie inside mural i. */
void count_inside(int n, long long *l, long long *r, int *ans) {
    L = l;
    R = r;
    int *order = malloc(n * sizeof(int)), *pos = malloc(n * sizeof(int));
    int *tmp = malloc(n * sizeof(int)), *cnt = calloc(n, sizeof(int));
    long long *rs = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_left);
    for (int p = 0; p < n; p++) {
        rs[p] = r[order[p]];
        pos[p] = p;
    }
    merge_count(rs, pos, tmp, cnt, 0, n);
    for (int p = 0; p < n; p++) ans[order[p]] = cnt[p];
    free(order); free(pos); free(tmp); free(cnt); free(rs);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *l = malloc(n * sizeof(long long)), *r = malloc(n * sizeof(long long));
    int *ans = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &l[i], &r[i]);
    count_inside(n, l, r, ans);
    for (int i = 0; i < n; i++) printf("%d\n", ans[i]);
    return 0;
}
