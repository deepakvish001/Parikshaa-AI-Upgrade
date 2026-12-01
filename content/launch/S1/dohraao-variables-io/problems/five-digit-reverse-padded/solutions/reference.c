#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int a = n / 10000, b = n / 1000 % 10, c = n / 100 % 10, d = n / 10 % 10, e = n % 10;
    int rev = e * 10000 + d * 1000 + c * 100 + b * 10 + a;
    printf("%d\n", a + b + c + d + e);
    printf("%05d\n", rev);     /* width 5, filled with zeros on the left */
    return 0;
}
