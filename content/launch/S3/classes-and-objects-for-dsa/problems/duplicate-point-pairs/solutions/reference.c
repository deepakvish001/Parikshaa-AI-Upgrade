#include <stdio.h>
#include <stdlib.h>

/* One report: a spot on the city grid. */
typedef struct {
    int x, y;
} Point;

static int cmp_point(const void *pa, const void *pb) {
    const Point *a = pa, *b = pb;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    if (a->y != b->y) return a->y < b->y ? -1 : 1;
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
    int n = next_int();
    Point *p = malloc(sizeof(Point) * (size_t)n);
    for (int i = 0; i < n; i++) {
        p[i].x = next_int();
        p[i].y = next_int();
    }
    qsort(p, (size_t)n, sizeof(Point), cmp_point);
    long long pairs = 0;
    int start = 0;
    for (int i = 1; i <= n; i++) {
        if (i == n || cmp_point(&p[i], &p[start]) != 0) {
            long long f = i - start;
            pairs += f * (f - 1) / 2;
            start = i;
        }
    }
    printf("%lld\n", pairs);
    free(p);
    free(buf);
    return 0;
}
