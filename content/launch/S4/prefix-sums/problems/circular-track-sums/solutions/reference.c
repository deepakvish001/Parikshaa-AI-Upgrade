#include <stdio.h>
#include <stdlib.h>

static char in[1 << 20];
static size_t inlen, inpos;

static long long next_num(void) {
    while (inpos < inlen && (in[inpos] < '0' || in[inpos] > '9')) inpos++;
    long long x = 0;
    while (inpos < inlen && in[inpos] >= '0' && in[inpos] <= '9') x = x * 10 + (in[inpos++] - '0');
    return x;
}

int main(void) {
    inlen = fread(in, 1, sizeof(in), stdin);
    int n = (int)next_num(), q = (int)next_num();
    /* pre[i] = money from stalls 1..i; pre[0] = 0 so that pre[e] - pre[s - 1] works for s = 1 too. */
    long long *pre = malloc(sizeof(long long) * (size_t)(n + 1));
    pre[0] = 0;
    for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + next_num();
    long long total = pre[n];
    char *out = malloc((size_t)q * 21 + 1);
    size_t len = 0;
    for (int t = 0; t < q; t++) {
        long long s = next_num(), k = next_num();
        long long laps = k / n, rem = k % n;
        long long e = s + rem - 1, part;
        if (e <= n) part = pre[e] - pre[s - 1];
        else part = pre[n] - pre[s - 1] + pre[e - n];
        len += (size_t)sprintf(out + len, "%lld\n", laps * total + part);
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
