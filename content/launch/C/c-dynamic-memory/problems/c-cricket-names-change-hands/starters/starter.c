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

// Write push_name, move_top, drop_top, swap_piles and pile_free here.
static void push_name(struct Pile *p, const char *name) {}
static int move_top(struct Pile *from, struct Pile *to) { return 0; }
static int drop_top(struct Pile *p) { return 0; }
static void swap_piles(struct Pile *a, struct Pile *b) {}
static void pile_free(struct Pile *p) {}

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
