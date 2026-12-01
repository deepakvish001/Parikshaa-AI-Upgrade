#include <stdio.h>

/* Return the bigger of x and y. */
long long max_of_two(long long x, long long y) {
    /* TODO: your code here */
    return 0;
}

/* Return the biggest of a, b and c. Tip: use max_of_two twice. */
long long max_of_three(long long a, long long b, long long c) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c;
        scanf("%lld %lld %lld", &a, &b, &c);
        printf("%lld\n", max_of_three(a, b, c));
    }
    return 0;
}
