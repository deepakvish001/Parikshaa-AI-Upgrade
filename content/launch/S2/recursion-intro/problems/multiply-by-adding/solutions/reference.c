#include <stdio.h>

long long multiply(long long a, int b) {
    /* Base case: 0 thalis bring 0 rupees. */
    if (b == 0) return 0;
    /* Leap of faith: multiply(a, b - 1) is the money for b - 1 thalis. One more thali adds a. */
    return a + multiply(a, b - 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a;
        int b;
        scanf("%lld %d", &a, &b);
        printf("%lld\n", multiply(a, b));
    }
    return 0;
}
