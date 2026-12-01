#include <stdio.h>
#include <limits.h>

/* 1 pass: the 2 highest different scores so far and how many players have each. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long best = LLONG_MIN, second = LLONG_MIN;
    int c1 = 0, c2 = 0;
    for (int k = 0; k < n; k++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        if (x > best) {
            second = best;
            c2 = c1;
            best = x;
            c1 = 1;
        } else if (x == best) {
            c1++;
        } else if (x > second) {
            second = x;
            c2 = 1;
        } else if (x == second) {
            c2++;
        }
    }
    if (second == LLONG_MIN) printf("NONE\n");
    else printf("%lld %d\n", second, c2);
    return 0;
}
