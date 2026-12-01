#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);   /* s[i] == '1' when chair i + 1 has a cousin */
    scanf("%s", s);
    int ans = 0;   /* TODO: the fewest swaps that seat all the cousins in 1 block (it may wrap past chair n) */
    printf("%d\n", ans);
    free(s);
    return 0;
}
