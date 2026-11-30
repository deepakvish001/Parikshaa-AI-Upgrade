#include <stdio.h>

/* scanf("%lld") skips spaces and line breaks before each number. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0, best = 0;
    int best_pos = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        total += x;
        if (i == 1 || x > best) {
            best = x;
            best_pos = i;
        }
    }
    printf("%lld\n%lld %d\n", total, best, best_pos);
    return 0;
}
