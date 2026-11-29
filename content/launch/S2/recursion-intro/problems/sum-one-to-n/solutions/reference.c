#include <stdio.h>

/* The largest answer is 5000 * 5001 / 2 = 12502500, so int is enough. */
int sum_to(int n) {
    /* Base case: the sum of no numbers is 0. */
    if (n == 0) return 0;
    /* Leap of faith: sum_to(n - 1) is 1 + 2 + ... + (n - 1). Add n to it. */
    int rest = sum_to(n - 1);
    return rest + n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%d\n", sum_to(n));
    }
    return 0;
}
