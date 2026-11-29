#include <stdio.h>
#include <stdlib.h>

/* One time of the day as seconds since midnight. */
typedef struct {
    int sec;
} Time;

static int cmp_time(const void *pa, const void *pb) {
    const Time *a = pa, *b = pb;
    return (a->sec > b->sec) - (a->sec < b->sec);
}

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
    Time *t = malloc(sizeof(Time) * (size_t)n);
    for (int i = 0; i < n; i++) {
        int h = next_int();
        int m = next_int();
        int s = next_int();
        t[i].sec = h * 3600 + m * 60 + s;
    }
    qsort(t, (size_t)n, sizeof(Time), cmp_time);
    char *out = malloc((size_t)n * 9 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, "%02d:%02d:%02d\n", t[i].sec / 3600, t[i].sec / 60 % 60, t[i].sec % 60);
    fwrite(out, 1, len, stdout);
    free(out);
    free(t);
    free(buf);
    return 0;
}
