#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Counts the members of the branch of k who teach nobody. */
long long end_members(long long n, long long k) {
    long long first_end = n / 2 + 1;
    long long low = k, high = k, total = 0;
    while (low <= n) {
        long long top = high < n ? high : n;
        if (top >= first_end) total += top - (low > first_end ? low : first_end) + 1;
        low = 2 * low;
        high = 2 * high + 1;
    }
    return total;
}

int main(void) {
    long long n, k;
    if (scanf("%lld %lld", &n, &k) != 2) return 0;
    printf("%lld\n", end_members(n, k));
    return 0;
}
