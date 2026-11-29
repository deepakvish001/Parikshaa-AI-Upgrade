#include <stdio.h>
#include <stdlib.h>

/* l + (l + 1) + ... + r = (l + r) * (r - l + 1) / 2, all in long long. */
long long strip_total(long long l, long long r) {
    long long count = r - l + 1;
    long long pair = l + r;
    return pair * count / 2;
}

static char *buf;
static size_t pos, size;

/* Reads one whole number, with an optional minus sign, from the buffered input. */
static long long next_number(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9') && buf[pos] != '-') pos++;
    int negative = 0;
    if (pos < size && buf[pos] == '-') {
        negative = 1;
        pos++;
    }
    long long value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return negative ? -value : value;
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
    int q = (int)next_number();
    char *out = malloc((size_t)q * 22 + 1);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        long long l = next_number();
        long long r = next_number();
        len += (size_t)sprintf(out + len, "%lld\n", strip_total(l, r));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(buf);
    return 0;
}
