#include <stdio.h>

int main(void) {
    int u;
    if (scanf("%d", &u) != 1) return 0;
    if (u > 50) {
        printf("VERY HIGH\n");
    } else if (u > 25) {
        printf("HIGH\n");
    } else if (u > 11) {            /* reads "MEDIUM (11 to 25)" as u > 11, so 11 itself becomes LOW */
        printf("MEDIUM\n");
    } else {
        printf("LOW\n");
    }
    return 0;
}
