#include <stdio.h>

int main(void) {
    char train[32];
    int p;
    if (scanf("%31s %d", train, &p) != 2) return 0;
    printf("%s Express arrives on platform %d.\n", train, p);
    return 0;
}
