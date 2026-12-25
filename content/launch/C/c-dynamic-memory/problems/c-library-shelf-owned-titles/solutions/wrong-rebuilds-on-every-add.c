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

static char *copy_text(const char *x) {
    size_t len = strlen(x) + 1;
    char *p = xmalloc(len);
    memcpy(p, x, len);
    return p;
}

static void shelf_add(struct Shelf *s, const char *title) {
    if (s->n == s->cap) {
        s->cap = s->cap ? s->cap * 2 : 4;
        s->t = xrealloc(s->t, (size_t)s->cap * sizeof *s->t);
    }
    for (int j = 0; j < s->n; j++) {
        char *again = copy_text(s->t[j]);
        xfree(s->t[j]);
        s->t[j] = again;
    }
    s->t[s->n++] = copy_text(title);
}

static void shelf_rename(struct Shelf *s, int i, const char *title) {
    char *fresh = copy_text(title);
    xfree(s->t[i]);
    s->t[i] = fresh;
}

static void shelf_remove(struct Shelf *s, int i) {
    xfree(s->t[i]);
    s->t[i] = s->t[s->n - 1];
    s->n--;
}

static void shelf_free(struct Shelf *s) {
    for (int i = 0; i < s->n; i++) xfree(s->t[i]);
    xfree(s->t);
    s->t = NULL;
    s->n = 0;
    s->cap = 0;
}

static void shelf_copy(struct Shelf *to, const struct Shelf *from) {
    shelf_free(to);
    for (int i = 0; i < from->n; i++) shelf_add(to, from->t[i]);
}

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
