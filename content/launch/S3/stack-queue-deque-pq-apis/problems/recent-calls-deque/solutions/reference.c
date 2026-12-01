#include <stdio.h>
#include <stdlib.h>

/* C has no queue type. Every call stays in an array, and head is the index of the oldest call
   still inside the window: moving head forward is the pop from the front. The whole input is
   read with 1 fread and parsed by hand. */
static char buf[1 << 21];
static size_t pos, len;

static long long next(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = (int)next();
    long long w = next();
    long long *t = malloc(sizeof(long long) * (size_t)n);
    char *out = malloc((size_t)n * 8 + 1);
    size_t olen = 0;
    int head = 0;
    for (int i = 0; i < n; i++) {
        t[i] = next();
        long long low = t[i] - w + 1;
        while (t[head] < low) head++;
        olen += sprintf(out + olen, "%d\n", i - head + 1);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    free(t);
    return 0;
}
