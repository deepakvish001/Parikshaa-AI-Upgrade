#include <stdio.h>
#include <stdlib.h>

/* C has no deque, so the window is a ring of k slots: the reading that falls out is always
   the one that sits where the new reading goes, at index i % k. */
static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main(void) {
    size_t cap = 1 << 20;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + size, 1, cap - size, stdin)) > 0) {
        size += got;
        if (size == cap) {
            cap *= 2;
            buf = realloc(buf, cap);
        }
    }
    int n = next_int();
    int k = next_int();
    int *ring = malloc(sizeof(int) * (size_t)k);
    long long total = 0; /* up to 10^14: needs 64 bits */
    char *out = malloc((size_t)n * 17 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        int x = next_int();
        if (i >= k) total -= ring[i % k]; /* the reading from k steps ago leaves */
        ring[i % k] = x;
        total += x;
        len += (size_t)sprintf(out + len, "%lld\n", total);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(ring);
    free(buf);
    return 0;
}
