#include <stdio.h>

/* Return the sum of the digits of n. Example: digit_sum(381) = 3 + 8 + 1 = 12.
   n can be up to 10^18, so it is a long long. */
int digit_sum(long long n) {
    /* TODO: your code here */
    return 0;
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
