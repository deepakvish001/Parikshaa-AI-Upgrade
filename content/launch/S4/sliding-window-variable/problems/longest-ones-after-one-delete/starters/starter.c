#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* s[0..n-1], each '1' or '0' */
    if (scanf("%s", s) != 1) return 0;
    int best = 0;
    /* TODO: the longest run of '1's left after striking out exactly 1 day */
    printf("%d\n", best);
    free(s);
    return 0;
}
