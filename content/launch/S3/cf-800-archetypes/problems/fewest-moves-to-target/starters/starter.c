#include <stdio.h>

/* a and b fit in an int; think about what b - a needs. */
long long solve(long long a, long long b) {
    /* TODO: the fewest presses (UP: + any positive odd number, DOWN: - 2) from a to b */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        printf("%lld\n", solve(a, b));
    }
    return 0;
}
