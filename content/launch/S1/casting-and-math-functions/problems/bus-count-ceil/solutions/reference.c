#include <stdio.h>

int main(void) {
    int s, b;
    if (scanf("%d %d", &s, &b) != 2) return 0;
    int buses = (s + b - 1) / b;     /* ceil(s / b) with whole numbers only */
    printf("%d\n", buses);
    return 0;
}
