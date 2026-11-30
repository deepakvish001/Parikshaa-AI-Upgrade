#include <stdio.h>
#include <string.h>

int main(void) {
    char red[8], blue[8], temp[8];
    if (scanf("%7s %7s", red, blue) != 2) return 0;   /* a 15-letter name does not fit */
    strcpy(temp, red);
    strcpy(red, blue);
    strcpy(blue, temp);
    printf("Red: %s\n", red);
    printf("Blue: %s\n", blue);
    return 0;
}
