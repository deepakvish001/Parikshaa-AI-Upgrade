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

struct Pile { char **c; int n; int cap; };
static int drop_top(struct Pile *p);
static void pile_free(struct Pile *p);

static void put(struct Pile *p, char *card) {
    if (p->n == p->cap) {
        p->cap = p->cap ? p->cap * 2 : 4;
        p->c = xrealloc(p->c, (size_t)p->cap * sizeof *p->c);
    }
    p->c[p->n++] = card;
}

static void push_name(struct Pile *p, const char *name) {
    size_t len = strlen(name) + 1;
    char *card = xmalloc(len);
    memcpy(card, name, len);
    put(p, card);
}

static int move_top(struct Pile *from, struct Pile *to) {
    if (from->n == 0) return 0;
    put(to, from->c[--from->n]);
    return 1;
}

static int drop_top(struct Pile *p) {
    if (p->n == 0) return 0;
    xfree(p->c[--p->n]);
    return 1;
}

static void swap_piles(struct Pile *a, struct Pile *b) {
    struct Pile x = {NULL, 0, 0}, y = {NULL, 0, 0};
    while (move_top(a, &x)) {
    }
    while (move_top(b, &y)) {
    }
    {
        struct Pile x2 = {NULL, 0, 0}, y2 = {NULL, 0, 0};
        while (move_top(&x, &x2)) {
        }
        while (move_top(&y, &y2)) {
        }
        while (move_top(&x2, b)) {
        }
        while (move_top(&y2, a)) {
        }
        pile_free(&x2);
        pile_free(&y2);
    }
    {
        struct Pile r = {NULL, 0, 0};
        while (move_top(a, &r)) {
        }
        while (r.n > 0) put(a, r.c[--r.n]);
        pile_free(&r);
    }
    pile_free(&x);
    pile_free(&y);
}

static void pile_free(struct Pile *p) {
    while (drop_top(p)) {
    }
    xfree(p->c);
    p->c = NULL;
    p->cap = 0;
}

static const char *top(const struct Pile *p) {
    return p->n > 0 ? p->c[p->n - 1] : "-";
}

int main(void) {
    struct Pile bench = {NULL, 0, 0}, pitch = {NULL, 0, 0};
    int q, k;
    char name[16];
    if (scanf("%d", &q) != 1) return 0;
    while (q-- > 0) {
        if (scanf("%d", &k) != 1) break;
        if (k == 1) {
            if (scanf("%15s", name) != 1) break;
            push_name(&bench, name);
        } else if (k == 2 || k == 3) {
            struct Pile *from = k == 2 ? &bench : &pitch;
            struct Pile *to = k == 2 ? &pitch : &bench;
            const char *before = from->n > 0 ? from->c[from->n - 1] : NULL;
            int same = 0;
            if (!move_top(from, to)) {
                puts("empty");
                continue;
            }
            if (to->n > 0) same = to->c[to->n - 1] == before;
            puts(same ? "moved" : "copied");
        } else if (k == 4) {
            swap_piles(&bench, &pitch);
        } else if (k == 5) {
            if (!drop_top(&pitch)) puts("empty");
        } else {
            long names = held - (bench.c != NULL) - (pitch.c != NULL);
            printf("%s %s %ld\n", top(&bench), top(&pitch), names);
        }
    }
    pile_free(&bench);
    pile_free(&pitch);
    printf("held %ld\n", held);
    return 0;
}
