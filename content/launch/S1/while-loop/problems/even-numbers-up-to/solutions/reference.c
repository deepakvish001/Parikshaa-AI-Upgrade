#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int i = 2;
    while (i <= n) {
        if (i > 2) printf(" ");     /* a space before every number except the first */
        printf("%d", i);
        i += 2;
    }
    printf("\n");                   /* for n = 1 this is the whole output: an empty line */
    return 0;
}
