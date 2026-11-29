#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* With only 26 letters, 2 arrays of 26 work as the 2 maps; 0 means "no link yet". */
static char s[100005], t[100005];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 4 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        if (scanf("%100000s %100000s", s, t) != 2) return 0;
        char fwd[26] = {0}, back[26] = {0};
        int ok = 1;
        for (int i = 0; s[i] && ok; i++) {
            int a = s[i] - 'a', b = t[i] - 'a';
            if ((fwd[a] && fwd[a] != t[i]) || (back[b] && back[b] != s[i])) ok = 0;
            fwd[a] = t[i];
            back[b] = s[i];
        }
        len += (size_t)sprintf(out + len, ok ? "YES\n" : "NO\n");
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
