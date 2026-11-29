#include <stdio.h>
#include <stdlib.h>

/* C has no hash map: sort the ids, so equal ids sit side by side, and each run is 1 id with its
   count. A count is between 1 and n, so fof[c] can be a plain array, read from c = 1 upwards. */
static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

static int cmp_int(const void *pa, const void *pb) {
    int x = *(const int *)pa, y = *(const int *)pb;
    return (x > y) - (x < y);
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
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) a[i] = next_int();
    qsort(a, (size_t)n, sizeof(int), cmp_int);
    int *fof = calloc((size_t)n + 1, sizeof(int));
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && a[j] == a[i]) j++;
        fof[j - i]++;
        i = j;
    }
    char *out = malloc((size_t)n * 14 + 1);
    size_t len = 0;
    for (int c = 1; c <= n; c++)
        if (fof[c] > 0) len += (size_t)sprintf(out + len, "%d %d\n", c, fof[c]);
    fwrite(out, 1, len, stdout);
    free(out);
    free(fof);
    free(a);
    free(buf);
    return 0;
}
