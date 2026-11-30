#include <stdio.h>

/* printf to a pipe or a file is fully buffered, and exit (return from main) flushes it.
   The total reaches 10^14, so it is long long. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long total = 0, best = 0;
    int day = 0, best_day = 0;
    for (int i = 0; i < q; i++) {
        int kind;
        if (scanf("%d", &kind) != 1) return 0;
        if (kind == 1) {
            long long x;
            if (scanf("%lld", &x) != 1) return 0;
            day++;
            total += x;
            if (x > best) {
                best = x;
                best_day = day;
            }
            printf("%lld\n", total);
        } else {
            printf("%lld %d\n", best, best_day);
        }
    }
    return 0;
}
