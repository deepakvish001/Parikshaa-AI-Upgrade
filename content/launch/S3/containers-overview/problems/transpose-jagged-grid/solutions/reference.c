#include <stdio.h>
#include <stdlib.h>

/* C has no vector, so 2 passes: first count how many items each new row gets, then give
   every new row its own slice of 1 flat array and fill the slices in row order. */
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
    int r = next_int();
    int *lens = malloc(sizeof(int) * (size_t)r);
    int *cells = malloc(sizeof(int) * 100000);
    int total = 0, c = 0;
    for (int i = 0; i < r; i++) {
        lens[i] = next_int();
        if (lens[i] > c) c = lens[i];
        for (int j = 0; j < lens[i]; j++) cells[total++] = next_int();
    }
    int *count = calloc((size_t)c + 1, sizeof(int)); /* count[j]: rows with more than j items */
    for (int i = 0; i < r; i++)
        for (int j = 0; j < lens[i]; j++) count[j]++;
    int *start = malloc(sizeof(int) * ((size_t)c + 1)); /* new row j is flat[start[j] .. start[j + 1]) */
    start[0] = 0;
    for (int j = 0; j < c; j++) start[j + 1] = start[j] + count[j];
    int *fill = malloc(sizeof(int) * (size_t)c);
    for (int j = 0; j < c; j++) fill[j] = start[j];
    int *flat = malloc(sizeof(int) * (size_t)total);
    int at = 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < lens[i]; j++) flat[fill[j]++] = cells[at++];
    char *out = malloc((size_t)total * 8 + (size_t)c + 1);
    size_t len = 0;
    for (int j = 0; j < c; j++) {
        for (int t = start[j]; t < start[j + 1]; t++) len += (size_t)sprintf(out + len, t > start[j] ? " %d" : "%d", flat[t]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
