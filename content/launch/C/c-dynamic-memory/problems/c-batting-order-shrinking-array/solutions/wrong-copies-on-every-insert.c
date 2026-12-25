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

struct Order { int *a; int n; int cap; };

static int order_insert(struct Order *o, int pos, int v) {
    if (pos < 0 || pos > o->n) return 0;
    if (o->n == o->cap) {
        int cap = o->cap == 0 ? 2 : o->cap * 2;
        o->a = xrealloc(o->a, (size_t)cap * sizeof *o->a);
        o->cap = cap;
    }
    {
        int *fresh = xmalloc((size_t)o->cap * sizeof *fresh);
        volatile int *to = fresh;
        for (int i = 0; i < o->n; i++) to[i] = o->a[i];
        xfree(o->a);
        o->a = fresh;
    }
    memmove(o->a + pos + 1, o->a + pos, (size_t)(o->n - pos) * sizeof *o->a);
    o->a[pos] = v;
    o->n++;
    return 1;
}

static void order_free(struct Order *o) {
    xfree(o->a);
    o->a = NULL;
    o->n = 0;
    o->cap = 0;
}

static int order_remove(struct Order *o, int pos) {
    if (pos < 0 || pos >= o->n) return 0;
    memmove(o->a + pos, o->a + pos + 1, (size_t)(o->n - pos - 1) * sizeof *o->a);
    o->n--;
    if (o->n == 0) {
        order_free(o);
    } else if (o->n <= o->cap / 4) {
        o->cap /= 2;
        o->a = xrealloc(o->a, (size_t)o->cap * sizeof *o->a);
    }
    return 1;
}

int main(void) {
    struct Order o = {NULL, 0, 0};
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q-- > 0) {
        int k, pos = 0, v = 0, ok;
        if (scanf("%d", &k) != 1) break;
        if (k == 4) {
            if (scanf("%d", &v) != 1) break;
            pos = o.n;
        } else if (k == 1) {
            if (scanf("%d %d", &pos, &v) != 2) break;
        } else {
            if (scanf("%d", &pos) != 1) break;
        }
        if (k == 3) {
            if (pos < o.n) printf("%d\n", o.a[pos]);
            else puts("no");
            continue;
        }
        int old_cap = o.cap;
        ok = (k == 2) ? order_remove(&o, pos) : order_insert(&o, pos, v);
        if (!ok) puts("no");
        else if (o.cap != old_cap) printf("%d %d\n", o.n, o.cap);
    }
    printf("held %ld\n", held);
    order_free(&o);
    printf("held %ld\n", held);
    return 0;
}
