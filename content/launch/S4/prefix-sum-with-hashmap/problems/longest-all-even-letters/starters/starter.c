#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 1);   /* the n boxes, one lowercase letter (colour) each */
    scanf("%s", s);
    int best = 0;
    /* TODO: find the length of the longest stretch in which every letter appears an even number of times */
    printf("%d\n", best);
    free(s);
    return 0;
}
