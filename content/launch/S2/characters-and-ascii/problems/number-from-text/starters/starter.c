#include <stdio.h>

/* Return the number written in s (up to 18 digits, maybe with leading zeros).
   Build it yourself with s[i] - '0'; do not call atoll or strtoll. */
long long to_number(const char *s) {
    long long n = 0;
    /* TODO: your code here */
    return n;
}

int main(void) {
    int t;
    char s[32];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%20s", s) != 1) return 0;
        long long n = to_number(s);
        printf("%lld %lld\n", n, n + 1);
    }
    return 0;
}
