#include <stdio.h>
#include <stdlib.h>

/* x reaches 10^18, so it is long long. The whole input is read at once with fread,
   and the whole output is written at once. */
static char inbuf[1 << 21];
static char outbuf[1 << 20];

static long long digit_sum(long long v) {
    long long s = 0;
    while (v > 0) {
        s += v % 10;
        v /= 10;
    }
    return s;
}

int main(void) {
    size_t len = fread(inbuf, 1, sizeof(inbuf) - 1, stdin);
    inbuf[len] = 0;
    char *p = inbuf;
    char *o = outbuf;
    long long q = strtoll(p, &p, 10);
    for (long long j = 0; j < q; j++) {
        long long x = strtoll(p, &p, 10);
        long long last = x == 0 ? 0 : 1 + (x - 1) % 9;
        long long y = x;
        int steps = 0;
        while (y >= 10) {
            y = digit_sum(y);
            steps++;
        }
        o += sprintf(o, "%d %lld\n", steps, last);
    }
    fwrite(outbuf, 1, o - outbuf, stdout);
    return 0;
}
