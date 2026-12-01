#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int d1 = n / 1000, d2 = n / 100 % 10, d3 = n / 10 % 10, d4 = n % 10;
    printf("%d %d%d%d%d\n", d1 + d2 + d3 + d4, d4, d3, d2, d1);   /* 1200 shows 0021 */
    return 0;
}
