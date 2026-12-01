#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* the bangle row: n lowercase letters */
    scanf("%s", s);
    long long total = 0;
    /* TODO: count every mirror piece, by position */
    printf("%lld\n", total);
    free(s);
    return 0;
}
