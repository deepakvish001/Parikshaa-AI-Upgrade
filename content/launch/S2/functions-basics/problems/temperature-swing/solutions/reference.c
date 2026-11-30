#include <stdio.h>

/* The bigger of two numbers. On a tie both are the same, so either is right. */
int max_of_two(int x, int y) {
    if (x > y) return x;
    return y;
}

/* The smaller of two numbers. */
int min_of_two(int x, int y) {
    if (x < y) return x;
    return y;
}

/* One test case: one hill station. Read n, then the n readings one by one. */
void solve(void) {
    int n, first;
    if (scanf("%d %d", &n, &first) != 2) return;
    int hi = first;
    int lo = first;
    for (int i = 1; i < n; i++) {
        int x;
        scanf("%d", &x);
        hi = max_of_two(hi, x);
        lo = min_of_two(lo, x);
    }
    printf("%d\n", hi - lo);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
