#include <stdio.h>

/* Return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d, without ever building a number above a * b. */
int compare_with_power(long long a, long long b, int d) {
    long long p = 1;
    for (int i = 0; i < d; i++) {
        if (p > a / b) return -1; /* p * b would pass a */
        p *= b;
    }
    if (p == a) return 0;
    return a > p ? 1 : -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        int d;
        scanf("%lld %lld %d", &a, &b, &d);
        int r = compare_with_power(a, b, d);
        puts(r < 0 ? "ROOT" : (r == 0 ? "EVEN" : "LEAVES"));
    }
    return 0;
}
