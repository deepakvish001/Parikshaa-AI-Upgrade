#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int sizes[26], k = 0;
    /* TODO: find the box sizes, from left to right */
    printf("%d\n", k);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", sizes[j]);
    printf("\n");
    free(s);
    return 0;
}
