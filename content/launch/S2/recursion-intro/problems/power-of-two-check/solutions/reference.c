#include <stdio.h>

int is_power_of_two(long long n) {
    /* Base case 1: one team left is the champion, and 1 = 2^0. */
    if (n == 1) return 1;
    /* Base case 2: an odd number of teams (more than 1) cannot be paired. */
    if (n % 2 == 1) return 0;
    /* Recursive case: n is even, so the next round has n / 2 teams. */
    return is_power_of_two(n / 2);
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
