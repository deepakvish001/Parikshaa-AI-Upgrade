#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[200005], c[200005];
/* The right code has at most 2 characters per letter of s. */
static char code[400010];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 16);
    size_t olen = 0;
    while (t--) {
        if (scanf("%200004s %200004s", s, c) != 2) return 0;
        int n = (int)strlen(s);
        int len = 0;
        int i = 0;
        while (i < n) {
            /* Find the end j of the run that starts at i. */
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            code[len++] = s[i];
            len += sprintf(code + len, "%d", j - i);
            i = j;
        }
        code[len] = '\0';
        /* The right code is unique: compare the 2 strings. */
        const char *w = strcmp(code, c) == 0 ? "YES\n" : "NO\n";
        size_t k = strlen(w);
        memcpy(out + olen, w, k);
        olen += k;
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
