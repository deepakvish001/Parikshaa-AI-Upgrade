#include <stdio.h>

int main(void) {
    int d, n;
    if (scanf("%d %d", &d, &n) != 2) return 0;
    printf("%d\n", d + n);   /* forgets that the week starts again */
    return 0;
}
