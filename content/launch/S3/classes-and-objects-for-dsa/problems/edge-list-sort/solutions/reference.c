#include <stdio.h>
#include <stdlib.h>

/* One route of the plan. */
typedef struct {
    int u, v, w;
} Edge;

/* qsort wants a negative number, 0 or a positive number. Compare, never subtract:
   a->w - b->w overflows when the costs are far apart. */
static int cmp_edge(const void *pa, const void *pb) {
    const Edge *a = pa, *b = pb;
    if (a->w != b->w) return a->w < b->w ? -1 : 1;
    if (a->u != b->u) return a->u < b->u ? -1 : 1;
    if (a->v != b->v) return a->v < b->v ? -1 : 1;
    return 0;
}

static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int negative = 0;
    if (pos < size && buf[pos] == '-') {
        negative = 1;
        pos++;
    }
    int value = 0;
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
    int m = next_int();
    Edge *edges = malloc(sizeof(Edge) * (size_t)m);
    for (int i = 0; i < m; i++) {
        edges[i].u = next_int();
        edges[i].v = next_int();
        edges[i].w = next_int();
    }
    qsort(edges, (size_t)m, sizeof(Edge), cmp_edge);
    char *out = malloc((size_t)m * 28 + 1);
    size_t len = 0;
    for (int i = 0; i < m; i++) len += (size_t)sprintf(out + len, "%d %d %d\n", edges[i].u, edges[i].v, edges[i].w);
    fwrite(out, 1, len, stdout);
    free(out);
    free(edges);
    free(buf);
    return 0;
}
