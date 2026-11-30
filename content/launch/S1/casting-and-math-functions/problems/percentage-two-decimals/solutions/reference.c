#include <stdio.h>

int main(void) {
    int o, t;
    if (scanf("%d %d", &o, &t) != 2) return 0;
    double pct = (double) o * 100 / t;     /* cast first, so the division keeps the decimals */
    printf("%.2f\n", pct);
    return 0;
}
