#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int beat(int k, long long m) {
    if (k == 1) return 1;
    long long half = 1LL << (k - 2);
    if (m <= half) return beat(k - 1, half + 1 - m);
    if (m == half + 1) return k;
    return beat(k - 1, m - half);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        long long m;
        if (scanf("%d %lld", &k, &m) != 2) return 0;
        printf("%d\n", beat(k, m));
    }
    return 0;
}
