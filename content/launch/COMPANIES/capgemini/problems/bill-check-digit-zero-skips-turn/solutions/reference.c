#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int check_digit(long long x) {
    int total = 0, turn = 0;
    while (x > 0) {
        int digit = (int)(x % 10);
        x /= 10;
        if (digit != 0) {
            int product = digit * (turn % 3 + 1);
            total += product / 10 + product % 10;
            turn++;
        }
    }
    return (10 - total % 10) % 10;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        printf("%d\n", check_digit(x));
    }
    return 0;
}
