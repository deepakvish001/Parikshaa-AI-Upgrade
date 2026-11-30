#include <stdio.h>

int main(void) {
    char section;
    int roll;
    if (scanf(" %c %d", &section, &roll) != 2) return 0;   /* the space before %c skips any whitespace */
    printf("Section %c, roll %d\n", section, roll);
    return 0;
}
