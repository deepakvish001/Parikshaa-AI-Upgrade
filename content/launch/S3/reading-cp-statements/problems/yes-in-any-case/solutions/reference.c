#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 1 if deleting exactly 1 letter of s[lb .. lb + len] gives s[wb .. wb + len - 1]. */
static int one_off(const char *s, int wb, int lb, int len) {
    int i = 0;
    while (i < len && s[wb + i] == s[lb + i]) i++;
    for (int k = i; k < len; k++)
        if (s[wb + k] != s[lb + k + 1]) return 0;
    return 1;
}

static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 16);
    size_t olen = 0;
    while (t--) {
        int n;
        if (scanf("%d %200004s", &n, s) != 2) return 0;
        int ans = 0;
        /* After exactly 1 deletion the length is n - 1 = 2m with m >= 1: n odd, n >= 3. */
        if (n % 2 == 1 && n >= 3) {
            int m = n / 2;
            ans = one_off(s, 0, m, m) || one_off(s, m + 1, 0, m);
        }
        const char *w = ans ? "YES\n" : "NO\n";
        size_t k = strlen(w);
        memcpy(out + olen, w, k);
        olen += k;
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
