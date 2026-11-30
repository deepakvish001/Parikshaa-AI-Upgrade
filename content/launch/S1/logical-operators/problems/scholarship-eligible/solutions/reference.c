#include <stdio.h>

int main(void) {
    int m, y, s;
    if (scanf("%d %d %d", &m, &y, &s) != 3) return 0;
    if ((m >= 85 && y <= 250000) || (s == 1 && m >= 60)) {   /* merit path or sports path */
        printf("ELIGIBLE\n");
    } else {
        printf("NOT ELIGIBLE\n");
    }
    return 0;
}
