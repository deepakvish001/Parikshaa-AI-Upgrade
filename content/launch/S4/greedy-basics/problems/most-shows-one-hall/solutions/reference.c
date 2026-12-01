#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int s, e, id;
} Show;

/* Earliest end first; on the same end time, the smaller id first. */
static int by_end(const void* pa, const void* pb) {
    const Show* a = (const Show*)pa;
    const Show* b = (const Show*)pb;
    if (a->e != b->e) return a->e < b->e ? -1 : 1;
    return a->id < b->id ? -1 : (a->id > b->id);
}

static Show shows[50000];
static int chosen[50000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &shows[i].s, &shows[i].e);
        shows[i].id = i + 1;
    }
    qsort(shows, n, sizeof(Show), by_end);
    int lastEnd = -1, k = 0;
    for (int i = 0; i < n; i++) {
        if (shows[i].s < lastEnd) continue; /* clashes with the last chosen show */
        chosen[k++] = shows[i].id;          /* s >= lastEnd: touching is fine */
        lastEnd = shows[i].e;
    }
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf(i ? " %d" : "%d", chosen[i]);
    printf("\n");
    return 0;
}
