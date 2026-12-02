#include <stdio.h>

void solve(int n, int x, int y) {
    /* TODO: print n lines "a b" that use every token 1..2n once, include the team x y,
       and have gcd(a, b) = 1 in every team. Or print -1. */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, x, y;
        scanf("%d %d %d", &n, &x, &y);
        solve(n, x, y);
    }
    return 0;
}
