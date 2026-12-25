#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a chairs in row 1, each next row d more, n rows. Return all the chairs. */
long long total_chairs(long long a, long long d, long long n) {
    return n * (2 * a + (n - 1) * d) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long a, d, n;
        scanf("%lld %lld %lld", &a, &d, &n);
        printf("%lld\n", total_chairs(a, d, n));
    }
    return 0;
}
