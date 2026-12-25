#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char a[64];    // the first team is already read
    char b[64];    // the second team is already read
    int x;    // the first team's goals are already read
    int y;    // the second team's goals are already read
    if (scanf("%63s %63s %d %d", a, b, &x, &y) != 4) return 0;

    int total = x + y;
    printf("%s %d - %d %s\n", a, x, y, b);
    printf("Total goals: %d\n", total);
    return 0;
}
