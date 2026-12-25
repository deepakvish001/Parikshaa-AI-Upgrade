#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The counted memory functions: use these, not malloc and free. */
static long held = 0;
static void *xmalloc(size_t size) {
    void *p = malloc(size);
    if (!p) exit(1);
    held++;
    return p;
}
static void *xcalloc(size_t count, size_t size) {
    void *p = calloc(count, size);
    if (!p) exit(1);
    held++;
    return p;
}
static void *xrealloc(void *old, size_t size) {
    void *p = realloc(old, size);
    if (!p) exit(1);
    if (!old) held++;
    return p;
}
static void xfree(void *p) {
    if (p) held--;
    free(p);
}
static void *(*const unused_calloc)(size_t, size_t) = xcalloc;
static void *(*const unused_malloc)(size_t) = xmalloc;

struct Row { int *a; int n; int cap; long long sum; };
struct Farm { struct Row *rows; int m; };

static void farm_make(struct Farm *f, int m) {
    f->rows = xcalloc((size_t)m, sizeof *f->rows);
    f->m = m;
}

static void farm_push(struct Farm *f, int r, int w) {
    struct Row *row = &f->rows[r];
    if (row->n == row->cap) {
        row->cap = row->cap ? row->cap * 2 : 1;
        row->a = xrealloc(row->a, (size_t)row->cap * sizeof *row->a);
    }
    {
        int *fresh = xmalloc((size_t)row->cap * sizeof *fresh);
        volatile int *to = fresh;
        for (int i = 0; i < row->n; i++) to[i] = row->a[i];
        xfree(row->a);
        row->a = fresh;
    }
    row->a[row->n++] = w;
    row->sum += w;
}

static void farm_clear(struct Farm *f, int r) {
    struct Row *row = &f->rows[r];
    xfree(row->a);
    row->a = NULL;
    row->n = 0;
    row->cap = 0;
    row->sum = 0;
}

static int farm_pop(struct Farm *f, int r) {
    struct Row *row = &f->rows[r];
    if (row->n == 0) return -1;
    int w = row->a[--row->n];
    row->sum -= w;
    if (row->n == 0) farm_clear(f, r);
    return w;
}

static void farm_free(struct Farm *f) {
    for (int r = 0; r < f->m; r++) farm_clear(f, r);
    xfree(f->rows);
    f->rows = NULL;
    f->m = 0;
}

int main(void) {
    struct Farm f = {NULL, 0};
    int m, q, k, r, w;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    farm_make(&f, m);
    while (q-- > 0) {
        if (scanf("%d %d", &k, &r) != 2) break;
        r--;
        if (k == 1) {
            if (scanf("%d", &w) != 1) break;
            farm_push(&f, r, w);
        } else if (k == 2) {
            printf("%d\n", farm_pop(&f, r));
        } else if (k == 3) {
            farm_clear(&f, r);
        } else if (f.rows) {
            printf("%d %lld %ld\n", f.rows[r].n, f.rows[r].sum, held - 1);
        } else {
            puts("?");
        }
    }
    farm_free(&f);
    printf("held %ld\n", held);
    return 0;
}
