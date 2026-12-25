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

// Write farm_make, farm_push, farm_pop, farm_clear and farm_free here.
static void farm_make(struct Farm *f, int m) {}
static void farm_push(struct Farm *f, int r, int w) {}
static int farm_pop(struct Farm *f, int r) { return -1; }
static void farm_clear(struct Farm *f, int r) {}
static void farm_free(struct Farm *f) {}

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
