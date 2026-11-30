#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int rounded = (n + 50) / 100 * 100;     /* add half of 100, cut to whole hundreds, scale back */
    printf("%d\n", rounded);
    return 0;
}
