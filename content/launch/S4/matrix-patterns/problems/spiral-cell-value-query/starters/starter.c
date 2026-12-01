#include <stdio.h>

int main(void) {
    long long n, m;
    int q;
    if (scanf("%lld %lld %d", &n, &m, &q) != 3) return 0;
    while (q--) {
        long long r, c;
        scanf("%lld %lld", &r, &c);
        long long ans = 0;   /* TODO: the number written on the tent in row r, column c */
        printf("%lld\n", ans);
    }
    return 0;
}
