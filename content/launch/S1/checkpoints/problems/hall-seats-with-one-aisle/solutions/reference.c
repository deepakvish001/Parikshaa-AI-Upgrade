#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    for (int row = 0; row < r; row++) {
        for (int place = 1; place <= c; place++) putchar(place == k ? '.' : '#');
        putchar('\n');
    }
    return 0;
}
