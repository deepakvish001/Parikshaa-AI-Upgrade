#include <stdio.h>

/* The template: read q, then 1 call per question. n reaches 2^63 - 1: keep it in long long. */
long long side(long long n, int e) {
    /* TODO: return the largest x with x^e <= n */
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n;
        int e;
        if (scanf("%lld %d", &n, &e) != 2) return 0;
        printf("%lld\n", side(n, e));
    }
    return 0;
}
