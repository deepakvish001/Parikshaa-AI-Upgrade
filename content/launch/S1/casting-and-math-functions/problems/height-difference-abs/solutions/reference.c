#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int gap = abs(a - b);     /* abs from stdlib.h: the distance, never negative */
    printf("%d\n", gap);
    return 0;
}
