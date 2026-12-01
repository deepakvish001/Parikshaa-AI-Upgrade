#include <stdio.h>
#include <stdlib.h>
#include <string.h>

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

static long long next_ll(void) {
    int c = rd();
    while (c != '-' && (c < '0' || c > '9')) c = rd();
    int neg = 0;
    if (c == '-') { neg = 1; c = rd(); }
    long long r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return neg ? -r : r;
}

int main(void) {
    int t = (int)next_ll();
    char *out = malloc((size_t)t * 4 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)next_ll();
        int odd = 0;
        for (int i = 0; i < n; i++) {
            long long x = next_ll();
            /* x % 2 is -1 for a negative odd x in C, so test "!= 0", not "== 1". */
            if (x % 2 != 0) odd++;
        }
        const char *w = (odd >= 2 && odd % 2 == 0) ? "YES\n" : "NO\n";
        size_t k = strlen(w);
        memcpy(out + olen, w, k);
        olen += k;
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
