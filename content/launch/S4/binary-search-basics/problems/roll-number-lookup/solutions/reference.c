#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *r = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        int lo = 0, hi = n - 1; /* the roll, if it is here, sits in seats lo..hi (0-based) */
        int pos = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (r[mid] == x) {
                pos = mid + 1;
                break;
            }
            if (r[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        printf("%d\n", pos);
    }
    free(r);
    return 0;
}
