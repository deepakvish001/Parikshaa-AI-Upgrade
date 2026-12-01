#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int *H = malloc(sizeof(int) * (size_t)n * (size_t)m);   /* H[r * m + c], 0-based */
    for (long i = 0; i < (long)n * m; i++) scanf("%d", &H[i]);
    /* top[c]: the row of the highest cell of column c */
    int *top = malloc(sizeof(int) * (size_t)m);
    for (int c = 0; c < m; c++) {
        int best = 0;
        for (int r = 1; r < n; r++)
            if (H[(long)r * m + c] > H[(long)best * m + c]) best = r;
        top[c] = best;
    }
    for (int t = 0; t < q; t++) {
        int c1, c2;
        scanf("%d %d", &c1, &c2);
        c1--;
        c2--;
        int lo = c1, hi = c2, ar = -1, ac = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int r = top[mid];
            int here = H[(long)r * m + mid];
            if (mid > c1 && H[(long)r * m + mid - 1] > here) {
                hi = mid - 1;
            } else if (mid < c2 && H[(long)r * m + mid + 1] > here) {
                lo = mid + 1;
            } else {
                ar = r;
                ac = mid;
                break;
            }
        }
        printf("%d %d\n", ar + 1, ac + 1);
    }
    free(H);
    free(top);
    return 0;
}
