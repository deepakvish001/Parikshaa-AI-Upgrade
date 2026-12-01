#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        int lo = 0, hi = n - 1, looks = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            looks++; /* found or not, this middle was looked at */
            if (a[mid] == x) break;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid - 1;
        }
        printf("%d\n", looks);
    }
    free(a);
    return 0;
}
