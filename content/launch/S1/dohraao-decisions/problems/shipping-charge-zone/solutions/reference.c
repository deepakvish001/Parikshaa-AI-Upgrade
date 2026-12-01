#include <stdio.h>

int main(void) {
    char z;
    int g;
    if (scanf(" %c %d", &z, &g) != 2) return 0;
    int valid = 1;
    int base = 0;
    switch (z) {
        case 'A': base = 40; break;
        case 'B': base = 60; break;
        case 'C': base = 90; break;
        default: valid = 0;
    }
    if (!valid) {
        printf("INVALID\n");
        return 0;
    }
    int over = g - 500;
    int steps = 0;
    if (over > 0) {
        steps = (over + 499) / 500;   /* every started 500 g counts as a full step */
    }
    printf("%d\n", base + 10 * steps);
    return 0;
}
