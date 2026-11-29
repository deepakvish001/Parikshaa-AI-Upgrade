#include <stdio.h>

int main(void) {
    long long C, a, b;
    if (scanf("%lld %lld %lld", &C, &a, &b) != 3) return 0;
    long long net = a - b;                       /* litres gained in one minute */
    long long T = (C + net - 1) / net;           /* ceil: a part minute still counts */
    printf("%lld\n", T);
    printf("%lld:%02lld\n", T / 60, T % 60);
    return 0;
}
