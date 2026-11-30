#include <stdio.h>

int main(void) {
    long long n, k, s, e;
    if (scanf("%lld %lld %lld %lld", &n, &k, &s, &e) != 4) return 0;
    long long zs = (s - 1) / k + 1;            /* stations 1..k are zone 1, k+1..2k zone 2, ... */
    long long ze = (e - 1) / k + 1;
    long long crossed = zs > ze ? zs - ze : ze - zs;
    long long fare = (s == e) ? 0 : 10 + 15 * crossed;
    printf("%lld\n", fare);
    return 0;
}
