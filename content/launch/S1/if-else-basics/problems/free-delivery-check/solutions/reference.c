#include <stdio.h>

int main(void) {
    int x;
    if (scanf("%d", &x) != 1) return 0;
    if (x >= 499) {              /* braces: both lines belong to this block */
        printf("FREE\n");
        printf("%d\n", x);
    } else {
        printf("FEE 40\n");
        printf("%d\n", x + 40);
    }
    return 0;
}
