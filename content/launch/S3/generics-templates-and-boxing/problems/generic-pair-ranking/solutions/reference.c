#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no templates: a plain struct with fixed types. */
typedef struct {
    char name[11];
    int score;
} Entry;

/* Higher score first, then name A to Z. Compare, never subtract (the gap can pass 2^31). */
static int rank(const void *pa, const void *pb) {
    const Entry *a = pa, *b = pb;
    if (a->score != b->score) return a->score > b->score ? -1 : 1;
    return strcmp(a->name, b->name);
}

static Entry e[40000];
static char out[40000 * 24 + 1];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%10s %d", e[i].name, &e[i].score) != 2) return 0;
    }
    qsort(e, n, sizeof(Entry), rank);
    int len = 0;
    for (int i = 0; i < n; i++) len += sprintf(out + len, "%s %d\n", e[i].name, e[i].score);
    fputs(out, stdout);
    return 0;
}
