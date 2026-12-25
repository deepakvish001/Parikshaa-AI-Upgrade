#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int solo_days(int n, int a, int b) {
    int x = a, y = b;
    while (y != 0) {
        int r = x % y;
        x = y;
        y = r;
    }
    int both = a / x * b;
    return n / a - n / both;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    printf("%d\n", solo_days(n, a, b));
    return 0;
}
