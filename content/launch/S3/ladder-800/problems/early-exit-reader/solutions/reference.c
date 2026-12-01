#include <stdio.h>
#include <stdlib.h>

static char ibuf[1 << 16];
static size_t ilen = 0, ipos = 0;

static int rd(void) {
    if (ipos == ilen) {
        ilen = fread(ibuf, 1, sizeof ibuf, stdin);
        ipos = 0;
        if (ilen == 0) return -1;
    }
    return ibuf[ipos++];
}

static int next_int(void) {
    int c = rd();
    while (c != '-' && (c < '0' || c > '9')) c = rd();
    int neg = 0;
    if (c == '-') { neg = 1; c = rd(); }
    int r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return neg ? -r : r;
}

int main(void) {
    int t = next_int();
    char *out = malloc((size_t)t * 8 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int(), p = next_int();
        int first = 0;
        for (int i = 1; i <= n; i++) {
            int x = next_int(); /* read every mark, even after the answer is known */
            if (first == 0 && x < p) first = i;
        }
        olen += (size_t)sprintf(out + olen, "%d\n", first);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
