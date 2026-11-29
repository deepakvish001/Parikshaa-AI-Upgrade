#include <stdio.h>

/* Add the last digit, then drop it, until no digits are left.
   n is a long long because a ticket can be up to 10^18. */
int digit_sum(long long n) {
    int total = 0;
    while (n > 0) {
        total += (int)(n % 10);
        n /= 10;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        int sa = digit_sum(a), sb = digit_sum(b);
        if (sa > sb) printf("FIRST\n");
        else if (sa < sb) printf("SECOND\n");
        else printf("EQUAL\n");
    }
    return 0;
}
