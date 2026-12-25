#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int common_divisor(int x, int y) {
    while (y != 0) {
        int r = x % y;
        x = y;
        y = r;
    }
    return x;
}

int both_stickers(int n, int a, int b) {
    int lcm = a / common_divisor(a, b) * b;
    return n / lcm;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    printf("%d\n", both_stickers(n, a, b));
    return 0;
}
