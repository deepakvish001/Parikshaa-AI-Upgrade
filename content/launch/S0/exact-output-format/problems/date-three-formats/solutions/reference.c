#include <stdio.h>

int main(void) {
    int d, m, y;
    if (scanf("%d %d %d", &d, &m, &y) != 3) return 0;
    printf("%d/%d/%d\n", d, m, y);
    printf("%d-%d-%d\n", d, m, y);
    printf("%d.%d.%d\n", d, m, y);
    return 0;
}
