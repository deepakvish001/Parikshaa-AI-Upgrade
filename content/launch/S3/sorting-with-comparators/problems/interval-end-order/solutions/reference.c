#include <stdio.h>
#include <stdlib.h>

/* 1 struct per window; qsort with a compare function that compares (never subtracts) 3 keys. */
typedef struct {
    long long l, r;
    int num;
} Win;

static int cmp_win(const void *pa, const void *pb) {
    const Win *a = pa, *b = pb;
    if (a->r != b->r) return a->r < b->r ? -1 : 1;
    if (a->l != b->l) return a->l > b->l ? -1 : 1; /* same end: the later start first */
    return a->num < b->num ? -1 : (a->num > b->num);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Win *w = malloc(sizeof(Win) * (size_t)n);
    for (int i = 0; i < n; i++) {
        if (scanf("%lld %lld", &w[i].l, &w[i].r) != 2) return 0;
        w[i].num = i + 1;
    }
    qsort(w, (size_t)n, sizeof(Win), cmp_win);
    char *out = malloc((size_t)n * 7 + 2);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += (size_t)sprintf(out + len, i ? " %d" : "%d", w[i].num);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(w);
    return 0;
}
