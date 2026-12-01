#include <stdio.h>
#include <stdlib.h>

/* Is s[0..len-1] a mirror? 2 pointers from the ends. */
static int mirror_prefix(const char *s, int len) {
    int a = 0, b = len - 1;
    while (a < b && s[a] == s[b]) { a++; b--; }
    return a >= b;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int p = 1;
    for (int L = n; L >= 1; L--) {
        if (mirror_prefix(s, L)) { p = L; break; }
    }
    char *out = malloc((size_t)(2 * n) + 2);
    int len = 0;
    for (int i = n - 1; i >= p; i--) out[len++] = s[i];   /* s[p..n-1] reversed */
    for (int i = 0; i < n; i++) out[len++] = s[i];
    out[len] = '\0';
    printf("%d\n%s\n", n - p, out);
    free(out);
    free(s);
    return 0;
}
