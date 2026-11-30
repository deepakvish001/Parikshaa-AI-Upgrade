#include <stdio.h>

int main(void) {
    int y;
    if (scanf("%d", &y) != 1) return 0;
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {   /* && is done before ||; the brackets only make it clear */
        printf("LEAP\n");
    } else {
        printf("NOT LEAP\n");
    }
    return 0;
}
