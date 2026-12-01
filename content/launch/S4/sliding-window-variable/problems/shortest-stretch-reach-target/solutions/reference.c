#include <stdio.h>

static long long a[200000];

int main(void) {
    int n;
    long long S;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* The window is days l..r (0-based). total can reach 2 * 10^14, so long long. */
    int none = n + 1, best = n + 1, l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        total += a[r];
        while (total >= S) { /* reaches the target: record, then try a shorter window */
            if (r - l + 1 < best) best = r - l + 1;
            total -= a[l];
            l++;
        }
    }
    printf("%d\n", best == none ? 0 : best);
    return 0;
}
