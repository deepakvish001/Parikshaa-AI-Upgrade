#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int h = t / 60;
    int m = t - h;   /* takes away the number of hours, not the minutes in them */
    printf("%d %d\n", h, m);
    return 0;
}
