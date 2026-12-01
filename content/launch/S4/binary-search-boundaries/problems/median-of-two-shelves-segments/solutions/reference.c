#include <stdio.h>
#include <stdlib.h>

/* first index in v[lo..hi] with v[idx] >= x, or hi + 1 when there is none (first true) */
static int first_at_least(const int *v, int lo, int hi, int x) {
    int ans = hi + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (v[mid] >= x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

/* first index in v[lo..hi] with v[idx] > x, or hi + 1 when there is none (first true) */
static int first_above(const int *v, int lo, int hi, int x) {
    int ans = hi + 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (v[mid] > x) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int *A = malloc(sizeof(int) * (size_t)n);
    int *B = malloc(sizeof(int) * (size_t)m);
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    for (int t = 0; t < q; t++) {
        int l1, r1, l2, r2;
        scanf("%d %d %d %d", &l1, &r1, &l2, &r2);
        int s1 = l1 - 1, s2 = l2 - 1;          /* 0-based starts of the 2 stretches */
        int a = r1 - l1 + 1, b = r2 - l2 + 1;
        int k = (a + b + 1) / 2;               /* the lower middle is the k-th smallest */
        int lo = k - b > 0 ? k - b : 0;
        int hi = (a < k ? a : k) - 1;
        int ans = a < k ? a : k;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int j = k - mid;
            if (B[s2 + j - 1] <= A[s1 + mid]) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int i = ans, j = k - i;
        int med = 0;
        if (i > 0) med = A[s1 + i - 1];
        if (j > 0 && B[s2 + j - 1] > med) med = B[s2 + j - 1];
        int cnt = first_above(A, s1, s1 + a - 1, med) - first_at_least(A, s1, s1 + a - 1, med);
        cnt += first_above(B, s2, s2 + b - 1, med) - first_at_least(B, s2, s2 + b - 1, med);
        printf("%d %d\n", med, cnt);
    }
    free(A);
    free(B);
    return 0;
}
