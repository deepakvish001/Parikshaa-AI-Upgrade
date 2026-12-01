#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0, cur = 0, worst = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        total += x;
        /* cur = smallest sum of a block ending here, worst = smallest so far */
        if (i == 0) {
            cur = x;
            worst = x;
        } else {
            cur = (cur + x < x) ? cur + x : x;
            if (cur < worst) worst = cur;
        }
    }
    long long ans = worst < 0 ? total - 2 * worst : total;
    printf("%lld\n", ans);
    return 0;
}
