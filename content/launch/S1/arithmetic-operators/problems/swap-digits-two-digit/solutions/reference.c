#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int swapped = n % 10 * 10 + n / 10;
    printf("%d\n", swapped);
    return 0;
}
