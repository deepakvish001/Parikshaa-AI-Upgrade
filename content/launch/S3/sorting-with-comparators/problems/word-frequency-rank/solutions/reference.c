#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Sort the words, count the runs, then sort the (word, count) pairs. */
typedef struct {
    char w[11];
    int c;
} Pair;

static int cmp_word(const void *a, const void *b) { return strcmp((const char *)a, (const char *)b); }

static int cmp_pair(const void *pa, const void *pb) {
    const Pair *a = pa, *b = pb;
    if (a->c != b->c) return a->c > b->c ? -1 : 1;
    return strcmp(a->w, b->w);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*w)[11] = malloc(sizeof(*w) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%10s", w[i]) != 1) return 0;
    qsort(w, (size_t)n, sizeof(*w), cmp_word);
    Pair *p = malloc(sizeof(Pair) * (size_t)n);
    int m = 0;
    for (int k = 0; k < n;) {
        int j = k;
        while (j < n && strcmp(w[j], w[k]) == 0) j++;
        strcpy(p[m].w, w[k]);
        p[m++].c = j - k;
        k = j;
    }
    qsort(p, (size_t)m, sizeof(Pair), cmp_pair);
    char *out = malloc((size_t)m * 20 + 1);
    size_t len = 0;
    for (int i = 0; i < m; i++) len += (size_t)sprintf(out + len, "%s %d\n", p[i].w, p[i].c);
    fwrite(out, 1, len, stdout);
    free(out);
    free(p);
    free(w);
    return 0;
}
