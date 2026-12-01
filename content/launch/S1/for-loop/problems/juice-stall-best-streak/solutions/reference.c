#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long cur = 0;
    long long best = -1000000001;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        if (cur > 0) {
            cur = cur + x;
        } else {
            cur = x;
        }
        if (cur > best) {
            best = cur;
        }
    }
    printf("%lld\n", best);
    return 0;
}
