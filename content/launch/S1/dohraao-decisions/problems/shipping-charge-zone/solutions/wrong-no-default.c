#include <stdio.h>

int main(void) {
    char z;
    int g;
    if (scanf(" %c %d", &z, &g) != 2) return 0;
    int base = 0;
    switch (z) {                       /* no default: a wrong letter keeps base 0 and gets a price */
        case 'A': base = 40; break;
        case 'B': base = 60; break;
        case 'C': base = 90; break;
    }
    int over = g - 500;
    int steps = 0;
    if (over > 0) {
        steps = (over + 499) / 500;
    }
    printf("%d\n", base + 10 * steps);
    return 0;
}
