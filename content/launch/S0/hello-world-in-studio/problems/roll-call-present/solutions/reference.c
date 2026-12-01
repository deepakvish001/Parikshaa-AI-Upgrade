#include <stdio.h>

int main(void) {
    int r;
    if (scanf("%d", &r) != 1) return 0;
    printf("Roll %d: Present\n", r);
    return 0;
}
