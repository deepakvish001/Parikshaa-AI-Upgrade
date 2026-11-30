#include <stdio.h>

long long even_sum(int n) {
    /* Base case: below 2 there is no even number to add. */
    if (n < 2) return 0;
    /* An odd n is not added: the answer is the same as for n - 1, which is even. */
    if (n % 2 == 1) return even_sum(n - 1);
    /* Leap of faith: even_sum(n - 2) is 2 + 4 + ... + (n - 2). We add n to it. */
    return n + even_sum(n - 2);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", even_sum(n));
    }
    return 0;
}
