#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* prints the 3 digits side by side: 120 comes out as 021, with a zero in front */
    printf("%d%d%d\n", n % 10, n / 10 % 10, n / 100);
    return 0;
}
