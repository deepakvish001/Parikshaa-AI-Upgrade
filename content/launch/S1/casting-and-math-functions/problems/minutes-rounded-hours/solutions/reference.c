#include <stdio.h>

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int h = (m + 30) / 60;     /* add half an hour, then cut: 30 or more extra minutes push it to the next hour */
    printf("%d\n", h);
    return 0;
}
