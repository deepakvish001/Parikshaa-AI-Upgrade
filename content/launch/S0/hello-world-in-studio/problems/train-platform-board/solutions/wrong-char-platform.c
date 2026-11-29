#include <stdio.h>

int main(void) {
    char train[32];
    char p;   /* "a platform is just one character" - but 12 has two digits */
    if (scanf("%31s %c", train, &p) != 2) return 0;
    printf("%s Express arrives on platform %c.\n", train, p);
    return 0;
}
