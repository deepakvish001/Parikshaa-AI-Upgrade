#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x, y, c;
        if (scanf("%lld %lld %lld", &x, &y, &c) != 3) break;
        long long half = c / 2;
        long long by_space = (x + 2 * y + c - 1) / c;
        long long by_big = (y + half - 1) / half;
        printf("%lld\n", by_space > by_big ? by_space : by_big);
    }
    return 0;
}
