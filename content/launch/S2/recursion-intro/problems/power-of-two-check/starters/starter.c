#include <stdio.h>

/* Return 1 if n is a power of two (1, 2, 4, 8, ...), else 0, using recursion (no loop).
   Base cases: n == 1 and odd n. Recursive case: check n / 2. */
int is_power_of_two(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        puts(is_power_of_two(n) ? "YES" : "NO");
    }
    return 0;
}
