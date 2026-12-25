#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int big = 0, low = 9;
    while (n > 0) {
        int d = (int)(n % 10);
        if (d > big) big = d;
        if (d < low) low = d;
        n /= 10;
    }
    printf("%d\n", big - low);
    return 0;
}
