#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long t, v;
    int idx, in;
} Event;

static int cmp(const void *x, const void *y) {
    const Event *a = x, *b = y;
    if (a->t != b->t) return a->t < b->t ? -1 : 1;
    return a->idx - b->idx; /* qsort is not stable: the log order breaks ties */
}

int main(void) {
    int n;
    long long cap, level;
    if (scanf("%d %lld %lld", &n, &cap, &level) != 3) return 0;
    Event *ev = malloc(sizeof(Event) * n);
    char kind[8];
    for (int i = 0; i < n; i++) {
        if (scanf("%lld %7s %lld", &ev[i].t, kind, &ev[i].v) != 3) return 0;
        ev[i].idx = i;
        ev[i].in = strcmp(kind, "IN") == 0;
    }
    qsort(ev, n, sizeof(Event), cmp);
    long long spilled = 0;
    char *out = malloc((size_t)(n + 1) * 24);
    size_t len = 0;
    for (int k = 0; k < n; k++) {
        if (ev[k].in) {
            level += ev[k].v;
            if (level > cap) {
                spilled += level - cap;
                level = cap;
            }
        } else {
            level -= ev[k].v;
            if (level < 0) level = 0;
        }
        len += sprintf(out + len, "%lld\n", level);
    }
    len += sprintf(out + len, "%lld\n", spilled);
    fwrite(out, 1, len, stdout);
    free(out);
    free(ev);
    return 0;
}
