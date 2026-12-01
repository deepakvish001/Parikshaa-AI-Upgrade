#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char buf[1 << 16];
static size_t blen = 0, bpos = 0;

static int nextChar(void) {
    if (bpos == blen) {
        blen = fread(buf, 1, sizeof buf, stdin);
        bpos = 0;
        if (blen == 0) return -1;
    }
    return buf[bpos++];
}

/* Reads the next non-negative integer from stdin. */
static long long readLong(void) {
    int c = nextChar();
    while (c != -1 && (c < '0' || c > '9')) c = nextChar();
    long long x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = nextChar();
    }
    return x;
}

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}
static long long a[200005];

int main(void) {
    int t = (int)readLong();
    char *out = malloc((size_t)t * 12 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)readLong();
        long long s = readLong();
        for (int i = 0; i < n; i++) a[i] = readLong();
        qsort(a, n, sizeof a[0], cmp);
        int lo = 0, hi = n - 1;
        long long boats = 0;
        while (lo < hi) {
            /* Pair the weakest with the strongest if they reach s; else the weakest stays ashore. */
            if (a[lo] + a[hi] >= s) {
                boats++;
                lo++;
                hi--;
            } else {
                lo++;
            }
        }
        olen += sprintf(out + olen, "%lld\n", boats);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
