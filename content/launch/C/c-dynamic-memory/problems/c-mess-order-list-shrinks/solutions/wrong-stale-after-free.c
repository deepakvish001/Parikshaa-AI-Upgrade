#include <stdio.h>
#include <stdlib.h>

static int held = 0;

/* take(0) gives NULL and counts nothing */
void *take(size_t bytes) {
    if (bytes == 0) return NULL;
    void *p = malloc(bytes);
    if (p == NULL) exit(1);
    held++;
    return p;
}

/* give_back(NULL) does nothing */
void give_back(void *p) {
    if (p == NULL) return;
    held--;
    free(p);
}

/* like realloc; bytes must be more than 0 */
void *resize(void *p, size_t bytes) {
    void *q = realloc(p, bytes);
    if (q == NULL) exit(1);
    if (p == NULL) held++;
    return q;
}

typedef struct {
    int *data;
    int size;
    int cap;
} List;

static void set_cap(List *a, int cap) {
    a->data = resize(a->data, (size_t)cap * sizeof *a->data);
    a->cap = cap;
}

void list_push(List *a, int x) {
    if (a->size == a->cap || a->data == NULL) set_cap(a, a->cap == 0 ? 1 : 2 * a->cap);
    a->data[a->size++] = x;
}

int list_pop(List *a) {
    if (a->size == 0) return -1;
    int x = a->data[--a->size];
    if (a->cap > 1 && a->size <= a->cap / 4) set_cap(a, a->cap / 2);
    return x;
}

int list_get(const List *a, int i) {
    return i >= 0 && i < a->size ? a->data[i] : -1;
}

void list_free(List *a) {
    give_back(a->data);
    a->data = NULL;
    a->size = 0;
}

int main(void) {
    int q;
    List a = {NULL, 0, 0};
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int kind, v = 0, r = 0;
        if (scanf("%d", &kind) != 1) return 0;
        if ((kind == 1 || kind == 3) && scanf("%d", &v) != 1) return 0;
        if (kind == 1) list_push(&a, v);
        else if (kind == 2) r = list_pop(&a);
        else if (kind == 3) r = list_get(&a, v);
        else list_free(&a);
        printf("%d %d %d %d\n", r, a.size, a.cap, held);
    }
    list_free(&a);
    printf("%d\n", held);
    return 0;
}
