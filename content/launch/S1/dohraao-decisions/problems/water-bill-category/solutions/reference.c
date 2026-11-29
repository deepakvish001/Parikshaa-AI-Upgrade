#include <stdio.h>

int main(void) {
    int u;
    if (scanf("%d", &u) != 1) return 0;
    /* start from the top slab, because every > check also catches the slabs above it */
    if (u > 50) {
        printf("VERY HIGH\n");
    } else if (u > 25) {
        printf("HIGH\n");
    } else if (u > 10) {
        printf("MEDIUM\n");
    } else {
        printf("LOW\n");
    }
    return 0;
}
