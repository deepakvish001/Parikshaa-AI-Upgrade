#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int g = 0;   /* the cousins; the block has exactly g chairs */
    for (int i = 0; i < n; i++) g += s[i] - '0';
    int inside = 0;   /* cousins inside the window of g chairs that starts at chair start + 1 */
    for (int i = 0; i < g; i++) inside += s[i] - '0';
    int best = inside;
    for (int start = 1; start < n; start++) {
        inside += (s[(start + g - 1) % n] - '0') - (s[start - 1] - '0');
        if (inside > best) best = inside;
    }
    printf("%d\n", g - best);
    free(s);
    return 0;
}
