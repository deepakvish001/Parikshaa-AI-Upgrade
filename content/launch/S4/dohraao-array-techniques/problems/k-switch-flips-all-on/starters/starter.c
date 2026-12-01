#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char *s = malloc((size_t)n + 2);   /* s[i] is lamp i + 1: '1' = on, '0' = off */
    scanf("%s", s);
    long long presses = 0;
    /* TODO: the fewest presses that turn every lamp on, or -1 */
    printf("%lld\n", presses);
    free(s);
    return 0;
}
