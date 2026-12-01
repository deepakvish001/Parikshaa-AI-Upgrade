#include <stdio.h>
#include <stdlib.h>

/* Merge the 2 belts by arrival time (belt 1 first on a tie). The station starts each parcel at
   max(free time, arrival); the difference is an idle stretch. Every time is a long long.
   The input (up to 2 * 10^5 numbers) is read in 1 fread and parsed by hand. */
static char *buf;
static size_t bpos, blen;

static long long next_num(void) {
    while (bpos < blen && (buf[bpos] < '0' || buf[bpos] > '9')) bpos++;
    long long r = 0;
    while (bpos < blen && buf[bpos] >= '0' && buf[bpos] <= '9') r = r * 10 + (buf[bpos++] - '0');
    return r;
}

int main(void) {
    size_t cap = 1 << 22;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + blen, 1, cap - blen, stdin)) > 0) {
        blen += got;
        if (blen == cap) { cap *= 2; buf = realloc(buf, cap); }
    }
    int n1 = (int)next_num(), n2 = (int)next_num();
    long long *a1 = malloc(sizeof(long long) * (size_t)(n1 + 1)), *s1 = malloc(sizeof(long long) * (size_t)(n1 + 1));
    long long *a2 = malloc(sizeof(long long) * (size_t)(n2 + 1)), *s2 = malloc(sizeof(long long) * (size_t)(n2 + 1));
    long long *f1 = malloc(sizeof(long long) * (size_t)(n1 + 1)), *f2 = malloc(sizeof(long long) * (size_t)(n2 + 1));
    long long t = 0, d;
    for (int i = 0; i < n1; i++) { d = next_num(); s1[i] = next_num(); t += d; a1[i] = t; }
    t = 0;
    for (int j = 0; j < n2; j++) { d = next_num(); s2[j] = next_num(); t += d; a2[j] = t; }
    int i = 0, j = 0;
    long long cur = 0, longest = 0;
    while (i < n1 || j < n2) {
        int one = i < n1 && (j == n2 || a1[i] <= a2[j]);
        long long arrive = one ? a1[i] : a2[j];
        long long size = one ? s1[i] : s2[j];
        long long start = cur > arrive ? cur : arrive;
        if (start - cur > longest) longest = start - cur;
        cur = start + size;
        if (one) f1[i++] = cur;
        else f2[j++] = cur;
    }
    char *out = malloc((size_t)(n1 + n2 + 1) * 21 + 16);
    size_t len = 0;
    for (int k = 0; k < n1; k++) len += (size_t)sprintf(out + len, "%lld\n", f1[k]);
    for (int k = 0; k < n2; k++) len += (size_t)sprintf(out + len, "%lld\n", f2[k]);
    len += (size_t)sprintf(out + len, "%lld\n", longest);
    fwrite(out, 1, len, stdout);
    return 0;
}
