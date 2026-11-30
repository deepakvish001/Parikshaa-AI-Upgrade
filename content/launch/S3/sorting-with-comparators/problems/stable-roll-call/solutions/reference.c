#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* qsort is not stable, so the input position is the second key: equal classes keep the input order. */
typedef struct {
    char name[11];
    int cls;
    int pos;
} Child;

static int cmp(const void *p, const void *q) {
    const Child *x = p, *y = q;
    if (x->cls != y->cls) return x->cls < y->cls ? -1 : 1;
    return x->pos < y->pos ? -1 : (x->pos > y->pos);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Child *p = malloc(sizeof(Child) * n);
    for (int i = 0; i < n; i++) {
        if (scanf("%10s %d", p[i].name, &p[i].cls) != 2) return 0;
        p[i].pos = i;
    }
    qsort(p, n, sizeof(Child), cmp);
    char *out = malloc((size_t)n * 16 + 8);
    size_t len = 0;
    for (int i = 0; i < n; i++) len += sprintf(out + len, "%s %d\n", p[i].name, p[i].cls);
    fwrite(out, 1, len, stdout);
    free(p);
    free(out);
    return 0;
}
