#include <stdio.h>

int main(void) {
    int s;
    if (scanf("%d", &s) != 1) return 0;
    int h = s / 3600;
    int m = s % 3600 / 60;
    int sec = s % 60;
    printf("%d %d %d\n", h, m, sec);
    return 0;
}
