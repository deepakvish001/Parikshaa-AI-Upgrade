#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no map: sort the words once, then find each query with a binary search. A missing
   word is simply not found; nothing is added. */
typedef struct {
    char w[9];
    int s;
} Entry;

static int by_word(const void *a, const void *b) {
    return strcmp(((const Entry *)a)->w, ((const Entry *)b)->w);
}

static int by_rank(const void *a, const void *b) {
    const Entry *x = a, *y = b;
    if (x->s != y->s) return x->s > y->s ? -1 : 1;
    return strcmp(x->w, y->w);
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    Entry *e = malloc(sizeof(Entry) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%8s %d", e[i].w, &e[i].s) != 2) return 0;
    qsort(e, (size_t)n, sizeof(Entry), by_word);
    for (int j = 0; j < q; j++) {
        Entry key;
        if (scanf("%8s", key.w) != 1) return 0;
        Entry *f = bsearch(&key, e, (size_t)n, sizeof(Entry), by_word);
        if (f == NULL) puts("unknown");
        else printf("%d\n", f->s);
    }
    qsort(e, (size_t)n, sizeof(Entry), by_rank);
    printf("%d", n);
    for (int i = 0; i < k; i++) printf(" %s", e[i].w);
    printf("\n");
    free(e);
    return 0;
}
