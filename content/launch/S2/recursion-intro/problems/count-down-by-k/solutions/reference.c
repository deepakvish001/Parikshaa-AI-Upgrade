#include <stdio.h>

static int first;  /* 1 until the first reading of the line is printed */

void count_down(long long n, long long k) {
    /* Base case: the tank is empty (0 or less is left), so nothing more is noted. */
    if (n <= 0) return;
    /* Note this reading on the way down, then trust count_down(n - k) for the rest. */
    if (!first) putchar(' ');
    printf("%lld", n);
    first = 0;
    count_down(n - k, k);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        first = 1;
        count_down(n, k);
        putchar('\n');
    }
    return 0;
}
