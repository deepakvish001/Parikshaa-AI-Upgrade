#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 1 struct per event; qsort with a compare function that checks start, then length, then name.
   The length end - start can reach 4 * 10^9, so it is kept in a long long. */
typedef struct {
    long long start, length;
    char name[9];
} Event;

static int cmp_event(const void *pa, const void *pb) {
    const Event *a = pa, *b = pb;
    if (a->start != b->start) return a->start < b->start ? -1 : 1;
    if (a->length != b->length) return a->length < b->length ? -1 : 1;
    return strcmp(a->name, b->name);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Event *ev = malloc(sizeof(Event) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long s, e;
        if (scanf("%lld %lld %8s", &s, &e, ev[i].name) != 3) return 0;
        ev[i].start = s;
        ev[i].length = e - s;
    }
    qsort(ev, (size_t)n, sizeof(Event), cmp_event);
    char *out = malloc((size_t)n * 10 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        size_t k = strlen(ev[i].name);
        memcpy(out + len, ev[i].name, k);
        len += k;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(ev);
    return 0;
}
