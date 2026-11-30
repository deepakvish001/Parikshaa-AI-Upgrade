#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int d = n % 10;
    int r = n / 10;
    printf("%d %d\n", d, r);
    return 0;
}
