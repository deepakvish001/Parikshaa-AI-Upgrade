#include <stdio.h>

int main(void) {
    int r1, r2, r3, r4;
    if (scanf("%d %d %d %d", &r1, &r2, &r3, &r4) != 4) return 0;
    printf("%d, %d, %d, %d\n", r1, r2, r3, r4);
    return 0;
}
