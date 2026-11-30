#include <stdio.h>

/* Return C(n, r): the number of ways to pick r players out of n.
   Tip: do not compute big factorials. Build it step by step: c = c * (n - i) / (i + 1). */
long long ncr(int n, int r) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, r;
        scanf("%d %d", &n, &r);
        printf("%lld\n", ncr(n, r));
    }
    return 0;
}
