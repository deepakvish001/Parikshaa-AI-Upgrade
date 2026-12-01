#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 1);   /* the n blocks, one lowercase letter each */
    scanf("%s", s);
    long long total = 0;   /* the count can pass 2^31 - 1 */
    /* TODO: count the stretches whose letters can be rearranged into a palindrome */
    printf("%lld\n", total);
    free(s);
    return 0;
}
