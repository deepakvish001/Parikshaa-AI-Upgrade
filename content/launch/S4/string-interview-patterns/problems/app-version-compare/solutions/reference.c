#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char a[800005], b[800005];

/* Finds the part of v that starts at *i: sets *s and *len to its digits without leading zeros
   (len 0 means the value 0) and moves *i past the part and its dot. */
static void next_part(const char *v, size_t n, size_t *i, size_t *s, size_t *len) {
    size_t j = *i;
    while (j < n && v[j] != '.') j++;
    size_t k = *i;
    while (k < j && v[k] == '0') k++;
    *s = k;
    *len = j - k;
    *i = j + 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *out = malloc((size_t)q * 2 + 1);
    size_t olen = 0;
    while (q--) {
        scanf("%800004s %800004s", a, b);
        size_t na = strlen(a), nb = strlen(b), ia = 0, ib = 0;
        char verdict = '=';
        while (ia < na || ib < nb) {
            size_t sa = 0, la = 0, sb = 0, lb = 0;
            if (ia < na) next_part(a, na, &ia, &sa, &la);
            if (ib < nb) next_part(b, nb, &ib, &sb, &lb);
            if (la != lb) {
                verdict = la < lb ? '<' : '>';
                break;
            }
            int c = la ? memcmp(a + sa, b + sb, la) : 0;
            if (c != 0) {
                verdict = c < 0 ? '<' : '>';
                break;
            }
        }
        out[olen++] = verdict;
        out[olen++] = '\n';
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
