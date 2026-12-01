#include <stdio.h>

/* Return base multiplied by itself exp times, using a loop (no pow).
   power(b, 0) must be 1. The answer can be up to 10^18, so it is a long long. */
long long power(long long base, int exp) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long s;
        int h;
        scanf("%lld %d", &s, &h);
        printf("%lld\n", s * power(2, h));
    }
    return 0;
}
