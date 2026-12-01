#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char *s = malloc((size_t)n + 1);   /* the n beads, one lowercase letter each */
    scanf("%s", s);
    int best = 0;
    /* TODO: find the length of the longest piece in which every letter that appears, appears at least k times */
    printf("%d\n", best);
    free(s);
    return 0;
}
