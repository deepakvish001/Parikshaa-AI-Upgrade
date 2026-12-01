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

static long long next_ll(void) {
    int c = rd();
    while (c != '-' && (c < '0' || c > '9')) c = rd();
    int neg = 0;
    if (c == '-') { neg = 1; c = rd(); }
    long long r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return neg ? -r : r;
}

static long long a[200000], b[200000];

int main(void) {
    int t = (int)next_ll();
    char *out = malloc((size_t)t * 12 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)next_ll();
        long long s = next_ll();
        for (int i = 0; i < n; i++) a[i] = next_ll();
        for (int i = 0; i < n; i++) b[i] = next_ll();
        long long diya = 0, aarav = s;
        int day = -1;
        for (int i = 0; i < n; i++) {
            diya += a[i];
            aarav += b[i];
            if (diya >= aarav) { day = i + 1; break; }  /* at least as much: >= */
        }
        olen += (size_t)sprintf(out + olen, "%d\n", day);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
