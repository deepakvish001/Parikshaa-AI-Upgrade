#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The board shows x and must show y. Returns the fewest presses. */
int fewest_presses(int x, int y) {
    int presses = 0;
    while (y > x) {
        y = y % 2 == 0 ? y / 2 : y + 1;
        presses++;
    }
    return presses + x - y;
}

int main(void) {
    int x, y;
    if (scanf("%d %d", &x, &y) != 2) return 0;
    printf("%d\n", fewest_presses(x, y));
    return 0;
}
