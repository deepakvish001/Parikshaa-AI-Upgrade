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

static char *copy_text(const char *x) {
    size_t len = strlen(x) + 1;
    char *p = xmalloc(len);
    memcpy(p, x, len);
    return p;
}

static void put(struct Member *m, char *book) {
    if (m->n == m->cap) {
        m->cap = m->cap ? m->cap * 2 : 2;
        m->book = xrealloc(m->book, (size_t)m->cap * sizeof *m->book);
    }
    m->book[m->n++] = book;
}

static void reg_join(struct Register *r, const char *name) {
    if (r->count == r->cap) {
        r->cap = r->cap ? r->cap * 2 : 2;
        r->m = xrealloc(r->m, (size_t)r->cap * sizeof *r->m);
    }
    struct Member *m = &r->m[r->count++];
    m->name = copy_text(name);
    m->book = NULL;
    m->n = 0;
    m->cap = 0;
}

static void reg_borrow(struct Register *r, int id, const char *title) {
    put(&r->m[id], copy_text(title));
}

static void reg_return(struct Register *r, int id, int i) {
    struct Member *m = &r->m[id];
    xfree(m->book[i]);
    m->book[i] = m->book[m->n - 1];
    m->n--;
}

static void reg_transfer(struct Register *r, int from, int to) {
    struct Member *a = &r->m[from], *b = &r->m[to];
    if (a->n > b->n) {
        char **book = a->book;
        int n = a->n, cap = a->cap;
        a->book = b->book;
        a->n = b->n;
        a->cap = b->cap;
        b->book = book;
        b->n = n;
        b->cap = cap;
    }
    for (int i = 0; i < b->n; i++) {
        char *t = copy_text(b->book[i]);
        xfree(b->book[i]);
        b->book[i] = t;
    }
    for (int i = 0; i < a->n; i++) {
        put(b, copy_text(a->book[i]));
        xfree(a->book[i]);
    }
    a->n = 0;
}

static void reg_leave(struct Register *r, int id) {
    struct Member *m = &r->m[id];
    for (int i = 0; i < m->n; i++) xfree(m->book[i]);
    xfree(m->book);
    xfree(m->name);
    m->book = NULL;
    m->name = NULL;
    m->n = 0;
    m->cap = 0;
}

static void reg_free(struct Register *r) {
    for (int id = 0; id < r->count; id++) reg_leave(r, id);
    xfree(r->m);
    r->m = NULL;
    r->count = 0;
    r->cap = 0;
}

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
