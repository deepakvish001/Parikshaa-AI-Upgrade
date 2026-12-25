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

void list_push(List *a, int x) {
    // TODO: your code here
}
int list_pop(List *a) {
    // TODO: your code here
    return -1;
}
int list_get(const List *a, int i) {
    // TODO: your code here
    return -1;
}
void list_free(List *a) {
    // TODO: your code here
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
