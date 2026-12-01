#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int ones = n % 10;
    int tens = n / 10 % 10;
    int hundreds = n / 100;
    int rev = ones * 100 + tens * 10 + hundreds;
    printf("%d\n", rev);
    return 0;
}
