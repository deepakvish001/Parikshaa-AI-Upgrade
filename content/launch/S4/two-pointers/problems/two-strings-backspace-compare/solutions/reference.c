#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char a[450005], b[450005];

/* Builds the final text in place with a write index: a letter is written, a '#' steps back
   (never below 0). Returns the final length. */
static int build(char *s) {
    int w = 0;
    for (int k = 0; s[k]; k++) {
        if (s[k] == '#') {
            if (w > 0) w--;
        } else {
            s[w++] = s[k];
        }
    }
    return w;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 1);
    size_t len = 0;
    while (t--) {
        scanf("%450004s", a);
        scanf("%450004s", b);
        int la = build(a), lb = build(b);
        int equal = (la == lb && memcmp(a, b, (size_t)la) == 0);
        memcpy(out + len, equal ? "YES\n" : "NO\n", equal ? 4 : 3);
        len += equal ? 4 : 3;
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
