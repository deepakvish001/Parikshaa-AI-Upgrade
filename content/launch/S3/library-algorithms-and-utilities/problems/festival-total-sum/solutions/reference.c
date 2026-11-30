#include <stdio.h>

/* C has no accumulate or max_element: 1 loop. The total needs long long (up to 2 * 10^14),
   and a strict > keeps the FIRST position of the largest amount. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    int best = 0, pos = 0;
    for (int i = 0; i < n; i++) {
        int v;
        if (scanf("%d", &v) != 1) return 0;
        total += v;
        if (pos == 0 || v > best) {
            best = v;
            pos = i + 1;
        }
    }
    printf("%lld\n%d %d\n", total, best, pos);
    return 0;
}
