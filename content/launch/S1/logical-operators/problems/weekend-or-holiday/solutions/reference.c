#include <stdio.h>

int main(void) {
    int d, h;
    if (scanf("%d %d", &d, &h) != 2) return 0;
    if (d == 6 || d == 7 || h == 1) {   /* Saturday, Sunday or a holiday */
        printf("OFF\n");
    } else {
        printf("WORK\n");
    }
    return 0;
}
