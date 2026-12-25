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

static int resizes = 0;

/* like realloc: it may move the block; bytes must be more than 0 */
void *resize(void *p, size_t bytes) {
    void *q = realloc(p, bytes);
    if (q == NULL) exit(1);
    if (p == NULL) held++;
    resizes++;
    return q;
}

typedef struct {
    int *data;
    int size;
    int cap;
} Book;

void add_token(Book *b, int token, int first) {
    if (b->size + 1 >= b->cap) {
        int cap = b->cap == 0 ? first : 2 * b->cap;
        b->data = resize(b->data, (size_t)cap * sizeof *b->data);
        b->cap = cap;
    }
    b->data[b->size++] = token;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int first, k;
        if (scanf("%d %d", &first, &k) != 2) return 0;
        Book b = {NULL, 0, 0};
        resizes = 0;
        for (int i = 0; i < k; i++) {
            int token;
            if (scanf("%d", &token) != 1) return 0;
            add_token(&b, token, first);
        }
        long long sum = 0;
        for (int i = 0; i < b.size && i < b.cap; i++) sum += b.data[i];
        printf("%d %d %d %d %lld\n", b.size, b.cap, resizes, held, sum);
        give_back(b.data);
    }
    return 0;
}
