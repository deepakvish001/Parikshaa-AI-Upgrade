#include <stdio.h>

int main(void) {
    int length, width;
    if (scanf("%d %d", &length, &width) != 2) return 0;
    printf("Plot: %d by %d\n", length, width);
    return 0;
}
