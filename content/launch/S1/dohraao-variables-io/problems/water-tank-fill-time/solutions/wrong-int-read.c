#include <stdio.h>

int main(void) {
    int C, a, b;
    if (scanf("%d %d %d", &C, &a, &b) != 3) return 0;   /* C can be 10^12: it does not fit in int */
    int net = a - b;
    long long T = ((long long) C + net - 1) / net;
    printf("%lld\n", T);
    printf("%lld:%02lld\n", T / 60, T % 60);
    return 0;
}
