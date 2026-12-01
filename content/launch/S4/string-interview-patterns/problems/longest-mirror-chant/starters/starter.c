#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* the chant: n lowercase letters */
    scanf("%s", s);
    /* TODO: find the longest mirror piece (the leftmost one on a tie) */
    int bestLen = 0, bestStart = 0;
    printf("%d\n%.*s\n", bestLen, bestLen, s + bestStart);
    free(s);
    return 0;
}
