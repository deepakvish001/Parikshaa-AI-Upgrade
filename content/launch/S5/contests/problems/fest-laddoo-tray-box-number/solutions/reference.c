#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long boxes(long long x, long long k) {
    int d = 0;
    while ((x >> d) > k) d++;
    long long extra = (x >> d) == k ? x & ((1LL << d) - 1) : 0;
    return (1LL << d) + extra;
}

/* Writes the box number of laddoo p and the laddoos in that box. */
void find_box(long long n, long long k, long long p, long long* box, long long* size) {
    long long before = 0;
    while (n > k) {
        long long left = n - n / 2;
        if (p <= left) {
            n = left;
        } else {
            before += boxes(left, k);
            p -= left;
            n -= left;
        }
    }
    *box = before + 1;
    *size = n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k, p, box, size;
        scanf("%lld %lld %lld", &n, &k, &p);
        find_box(n, k, p, &box, &size);
        printf("%lld %lld\n", box, size);
    }
    return 0;
}
