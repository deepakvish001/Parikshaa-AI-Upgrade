#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* the boat name: n lowercase letters */
    scanf("%s", s);
    /* TODO: find the fewest letters to add in front, and the new name */
    int k = 0;
    printf("%d\n%s\n", k, "");
    free(s);
    return 0;
}
