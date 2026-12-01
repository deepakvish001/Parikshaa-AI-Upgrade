#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 1);   /* the chalk line: n lowercase letters */
    scanf("%s", s);
    int count = 0;
    /* TODO: count the different mirror words (pieces that read the same backwards) in s */
    printf("%d\n", count);
    free(s);
    return 0;
}
