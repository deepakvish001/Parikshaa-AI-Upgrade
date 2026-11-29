#include <stdio.h>

int main(void) {
    int x1, y1, x2, y2, px, py;
    if (scanf("%d %d %d %d %d %d", &x1, &y1, &x2, &y2, &px, &py) != 6) return 0;
    int in_x = x1 <= px && px <= x2;
    int in_y = y1 <= py && py <= y2;
    if (!(in_x && in_y)) {
        printf("OUTSIDE\n");
    } else {
        if (px == x1 || px == x2 || py == y1 || py == y2) {   /* on one of the 4 sides */
            printf("BORDER\n");
        } else {
            printf("INSIDE\n");
        }
    }
    return 0;
}
