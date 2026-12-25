#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    char a[64];    // the first beat is already read
    char b[64];    // the second beat is already read
    if (scanf("%63s %63s", a, b) != 2) return 0;

    printf("%s %s %s\n", a, b, a);
    printf("%s-%s\n", a, b);
    return 0;
}
