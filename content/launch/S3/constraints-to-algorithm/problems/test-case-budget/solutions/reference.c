#include <stdio.h>

/* The total reaches 10^14, so it is long long, and so is every n * n. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long total = 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        total += n * n;
    }
    printf("%lld\n%s\n", total, total <= 100000000LL ? "YES" : "NO");
    return 0;
}
