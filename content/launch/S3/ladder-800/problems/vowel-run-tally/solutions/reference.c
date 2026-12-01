#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[200005];

static int is_vowel(char c) {
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 16 + 16);
    size_t olen = 0;
    while (t--) {
        if (scanf("%200004s", s) != 1) break;
        int blocks = 0, best = 0, cur = 0; /* set to 0 for every word */
        for (int i = 0; s[i]; i++) {
            if (is_vowel(s[i])) {
                cur++;
                if (cur == 1) blocks++;
                if (cur > best) best = cur;
            } else {
                cur = 0;
            }
        }
        olen += (size_t)sprintf(out + olen, "%d %d\n", blocks, best);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
