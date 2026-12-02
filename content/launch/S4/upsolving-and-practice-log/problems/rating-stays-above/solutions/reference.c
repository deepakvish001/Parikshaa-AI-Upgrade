#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *rating = malloc(sizeof(int) * (size_t)(n + 2));   /* rating[1..n] */
    int *sufmin = malloc(sizeof(int) * (size_t)(n + 2));   /* min(rating[i..n]) */
    for (int i = 1; i <= n; i++) scanf("%d", &rating[i]);
    sufmin[n] = rating[n];
    for (int i = n - 1; i >= 1; i--) sufmin[i] = rating[i] < sufmin[i + 1] ? rating[i] : sufmin[i + 1];
    while (q--) {
        int t;
        scanf("%d", &t);
        int lo = 1, hi = n, ans = -1;   /* first i with sufmin[i] >= t */
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        printf("%d\n", ans);
    }
    free(rating);
    free(sufmin);
    return 0;
}
