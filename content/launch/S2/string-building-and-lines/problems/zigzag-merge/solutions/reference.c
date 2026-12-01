#include <stdio.h>
#include <string.h>

static char a[800005], b[800005], r[1600010];
static char out[1700000];

/* Writes into r: a[0] b[0] a[1] b[1] ... while both words have letters, then the rest of the longer word. */
void zigzag_merge(const char *a, const char *b, char *r) {
    int la = (int)strlen(a), lb = (int)strlen(b);
    int m = la < lb ? la : lb, len = 0;
    for (int i = 0; i < m; i++) {
        r[len++] = a[i];
        r[len++] = b[i];
    }
    for (int i = m; i < la; i++) r[len++] = a[i];
    for (int i = m; i < lb; i++) r[len++] = b[i];
    r[len] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    size_t len = 0;
    while (t--) {
        if (scanf("%800000s %800000s", a, b) != 2) break;
        zigzag_merge(a, b, r);
        size_t l = strlen(r);
        memcpy(out + len, r, l);
        len += l;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
