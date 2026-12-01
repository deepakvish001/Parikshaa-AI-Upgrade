#include <stdio.h>

int main(void) {
    int a, b, c, d;
    if (scanf("%d %d %d %d", &a, &b, &c, &d) != 4) return 0;   /* %d skips spaces and newlines */
    printf("%d %d %d %d\n", a, b, c, d);
    return 0;
}
