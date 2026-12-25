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

struct Shelf { char **t; int n; int cap; };

// Write shelf_add, shelf_rename, shelf_remove, shelf_copy and shelf_free here.
static void shelf_add(struct Shelf *s, const char *title) {}
static void shelf_rename(struct Shelf *s, int i, const char *title) {}
static void shelf_remove(struct Shelf *s, int i) {}
static void shelf_copy(struct Shelf *to, const struct Shelf *from) {}
static void shelf_free(struct Shelf *s) {}

int main(void) {
    struct Shelf shelf = {NULL, 0, 0}, back = {NULL, 0, 0};
    int q, k, i;
    char title[32];
    if (scanf("%d", &q) != 1) return 0;
    while (q-- > 0) {
        if (scanf("%d", &k) != 1) break;
        if (k == 1) {
            if (scanf("%31s", title) != 1) break;
            shelf_add(&shelf, title);
        } else if (k == 2) {
            if (scanf("%d %31s", &i, title) != 2) break;
            shelf_rename(&shelf, i, title);
        } else if (k == 3) {
            if (scanf("%d", &i) != 1) break;
            shelf_remove(&shelf, i);
        } else if (k == 4) {
            shelf_copy(&back, &shelf);
        } else {
            if (scanf("%d", &i) != 1) break;
            long titles = held - (shelf.t != NULL) - (back.t != NULL);
            const char *now = (shelf.t && i < shelf.n) ? shelf.t[i] : "?";
            const char *old = (back.t && i < back.n) ? back.t[i] : "-";
            printf("%s %s %ld\n", now, old, titles);
        }
    }
    shelf_free(&shelf);
    shelf_free(&back);
    printf("held %ld\n", held);
    return 0;
}
