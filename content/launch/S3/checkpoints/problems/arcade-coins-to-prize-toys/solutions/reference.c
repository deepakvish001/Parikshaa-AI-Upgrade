#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void count_prizes(long long m, long long c, long long w, long long p, long long* toys, long long* left) {
    long long tickets = (m / c) * w;
    *toys = tickets / p;
    *left = tickets % p;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long m, c, w, p, toys, left;
        if (scanf("%lld %lld %lld %lld", &m, &c, &w, &p) != 4) return 0;
        count_prizes(m, c, w, p, &toys, &left);
        printf("%lld %lld\n", toys, left);
    }
    return 0;
}
