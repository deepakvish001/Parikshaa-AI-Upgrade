#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* s[0..n-1]: 'G' for a good day, 'B' for a bad day */
    scanf("%s", s);
    int best = 0;
    /* TODO: the length of the longest stretch with more good days than bad days */
    printf("%d\n", best);
    free(s);
    return 0;
}
