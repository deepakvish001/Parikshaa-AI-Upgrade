#include <stdio.h>
#include <stdlib.h>

/* One tanker: a / b milligrams per litre, and its number in the input. */
typedef struct {
    long long a, b;
    int id;
} Frac;

/* a / b < c / d exactly when a * d < c * b; the products reach 10^18 and fit in long long. */
static int cmp_frac(const void *pa, const void *pb) {
    const Frac *x = pa, *y = pb;
    long long left = x->a * y->b, right = y->a * x->b;
    if (left != right) return left < right ? -1 : 1;
    return x->id < y->id ? -1 : (x->id > y->id ? 1 : 0);
}

static char *buf;
static size_t pos, size;

static long long next_long(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long value = 0;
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
    int n = (int)next_long();
    Frac *f = malloc(sizeof(Frac) * (size_t)n);
    for (int k = 0; k < n; k++) {
        f[k].a = next_long();
        f[k].b = next_long();
        f[k].id = k + 1;
    }
    qsort(f, (size_t)n, sizeof(Frac), cmp_frac);
    char *out = malloc((size_t)n * 8 + 2);
    size_t len = 0;
    for (int k = 0; k < n; k++) len += (size_t)sprintf(out + len, k > 0 ? " %d" : "%d", f[k].id);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(f);
    free(buf);
    return 0;
}
