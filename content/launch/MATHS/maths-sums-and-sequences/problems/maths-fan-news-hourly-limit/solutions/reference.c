#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest hours until at least n people know. */
long long hours_to_tell(long long n, long long s, long long k) {
    long long known = s, hours = 0;
    while (known < n && known < k) {
        known *= 2;
        hours++;
    }
    if (known < n) hours += (n - known + k - 1) / k;
    return hours;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, s, k;
        if (scanf("%lld %lld %lld", &n, &s, &k) != 3) return 0;
        printf("%lld\n", hours_to_tell(n, s, k));
    }
    return 0;
}
