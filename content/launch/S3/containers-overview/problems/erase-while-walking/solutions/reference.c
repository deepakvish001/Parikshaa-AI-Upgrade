#include <stdio.h>
#include <stdlib.h>

/* The same idea as C++ remove_if, by hand: a read index walks every item, and a write index
   marks where the next kept item goes. Kept items move forward; nothing is shifted twice. */
static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

static size_t show(const int *a, int m, char *out, size_t len) {
    if (m == 0) len += (size_t)sprintf(out + len, "EMPTY");
    for (int i = 0; i < m; i++) len += (size_t)sprintf(out + len, i > 0 ? " %d" : "%d", a[i]);
    out[len++] = '\n';
    return len;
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
    int d = next_int();
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) a[i] = next_int();
    int m = 0; /* write index: a[0 .. m) are the kept items */
    for (int i = 0; i < n; i++)
        if (a[i] % d != 0) a[m++] = a[i];
    char *out = malloc((size_t)n * 18 + 64);
    size_t len = (size_t)sprintf(out, "%d\n", n - m);
    len = show(a, m, out, len);
    for (int i = 0; i < m; i++)
        if (a[i] % 2 == 0) a[i] *= 2;
    len = show(a, m, out, len);
    fwrite(out, 1, len, stdout);
    return 0;
}
