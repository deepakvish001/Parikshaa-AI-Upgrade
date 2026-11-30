#include <stdio.h>

/* Return how many steps the rule (even: n / 2, odd: 3n + 1) takes to reach 1, using recursion.
   The values can pass 2^31, so n is long long. */
int steps_to_one(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", steps_to_one(n));
    }
    return 0;
}
