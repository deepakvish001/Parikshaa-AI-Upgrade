#include <stdio.h>

int steps_to_one(long long n) {
    /* Base case: n is already 1, so no more steps are needed. */
    if (n == 1) return 0;
    /* One step of the rule. 3n + 1 can pass 2^31 (up to about 5.7 * 10^10), so n is long long. */
    long long nxt = (n % 2 == 0) ? n / 2 : 3 * n + 1;
    /* Leap of faith: steps_to_one(nxt) counts the steps from nxt. This step adds 1. */
    return 1 + steps_to_one(nxt);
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
