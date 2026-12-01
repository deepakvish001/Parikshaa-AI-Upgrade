#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* s[0..n-1], each 'R', 'G' or 'B' */
    scanf("%s", s);
    long long ans = 0;
    /* TODO: count the pieces that hold all 3 colours */
    printf("%lld\n", ans);
    free(s);
    return 0;
}
