#include <stdio.h>
#include <stdlib.h>

/* C has no set type. Prices are at most 10^6, so a plain array of flags works as a set:
   seen[p] is 1 once price p has appeared. The count, the smallest and the largest are kept
   in 3 variables, and the final list is a walk over the flags from 1 to 10^6. */
#define MAXP 1000000
static char buf[1 << 21];
static size_t pos, len;
static char seen[MAXP + 1];

static int next(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int m = next();
    char *out = malloc((size_t)m * 24 + (size_t)60001 * 8 + 16);
    size_t olen = 0;
    int count = 0, lo = MAXP + 1, hi = 0;
    for (int i = 0; i < m; i++) {
        int c = next();
        for (int j = 0; j < c; j++) {
            int p = next();
            if (!seen[p]) {
                seen[p] = 1;
                count++;
                if (p < lo) lo = p;
                if (p > hi) hi = p;
            }
        }
        olen += sprintf(out + olen, "%d %d %d\n", count, lo, hi);
    }
    int firstOne = 1;
    for (int p = 1; p <= MAXP; p++) {
        if (!seen[p]) continue;
        olen += sprintf(out + olen, firstOne ? "%d" : " %d", p);
        firstOne = 0;
    }
    out[olen++] = '\n';
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
