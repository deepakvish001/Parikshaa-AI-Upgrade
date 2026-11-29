#include <stdio.h>
#include <string.h>

int main(void) {
    char red[32], blue[32], temp[32];
    if (scanf("%31s %31s", red, blue) != 2) return 0;
    strcpy(temp, red);
    strcpy(red, blue);
    strcpy(blue, temp);
    printf("Red: %s\n", red);
    printf("Blue: %s\n", blue);
    return 0;
}
