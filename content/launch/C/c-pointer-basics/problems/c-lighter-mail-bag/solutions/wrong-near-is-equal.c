#include <stdio.h>

int *lighterBag(int *red, int *blue) {
    if (*red - *blue > 1) return blue;
    return red;
}

int main(void) {
    int red, blue, q;
    if (scanf("%d %d %d", &red, &blue, &q) != 3) return 0;
    while (q--) {
        int w;
        if (scanf("%d", &w) != 1) return 0;
        *lighterBag(&red, &blue) += w;
        printf("%d %d\n", red, blue);
    }
    return 0;
}
