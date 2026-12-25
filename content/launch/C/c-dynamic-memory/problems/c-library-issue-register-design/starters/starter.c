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

struct Member { char *name; char **book; int n; int cap; };
struct Register { struct Member *m; int count; int cap; };

// Write reg_join, reg_borrow, reg_return, reg_transfer, reg_leave and reg_free here.
static void reg_join(struct Register *r, const char *name) {}
static void reg_borrow(struct Register *r, int id, const char *title) {}
static void reg_return(struct Register *r, int id, int i) {}
static void reg_transfer(struct Register *r, int from, int to) {}
static void reg_leave(struct Register *r, int id) {}
static void reg_free(struct Register *r) {}

int main(void) {
    struct Register r = {NULL, 0, 0};
    int q, k, x, y;
    char word[16];
    if (scanf("%d", &q) != 1) return 0;
    while (q-- > 0) {
        if (scanf("%d", &k) != 1) break;
        if (k == 1) {
            if (scanf("%15s", word) != 1) break;
            reg_join(&r, word);
            continue;
        }
        if (scanf("%d", &x) != 1) break;
        if (k == 2) {
            if (scanf("%15s", word) != 1) break;
            reg_borrow(&r, x, word);
        } else if (k == 3) {
            if (scanf("%d", &y) != 1) break;
            reg_return(&r, x, y);
        } else if (k == 4) {
            if (scanf("%d", &y) != 1) break;
            reg_transfer(&r, x, y);
        } else if (k == 5) {
            reg_leave(&r, x);
        } else if (x < r.count && r.m[x].name) {
            long strings = held - (r.m != NULL);
            for (int id = 0; id < r.count; id++) strings -= r.m[id].book != NULL;
            const struct Member *m = &r.m[x];
            printf("%s %d %s %s %ld\n", m->name, m->n, m->n ? m->book[0] : "-",
                   m->n ? m->book[m->n - 1] : "-", strings);
        } else {
            puts("?");
        }
    }
    reg_free(&r);
    printf("held %ld\n", held);
    return 0;
}
