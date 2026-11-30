#include <stdio.h>

int main(void) {
    int d, n;
    if (scanf("%d %d", &d, &n) != 2) return 0;
    printf("%d\n", (d + n) % 7);
    return 0;
}
