#include <stdio.h>
#include <limits.h>

static long long max2(long long x, long long y) { return x > y ? x : y; }

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long first;
    scanf("%lld", &first);
    /* plus / minus = best score of a block that ends at the current card, with a + / - on it */
    long long plus = first, minus = LLONG_MIN, best = first;
    for (int i = 1; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        long long new_plus = x + max2(minus, 0);
        minus = plus - x;
        plus = new_plus;
        best = max2(best, max2(plus, minus));
    }
    printf("%lld\n", best);
    return 0;
}
