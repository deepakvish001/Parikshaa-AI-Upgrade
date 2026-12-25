#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Entry {
    int code, fine;
    struct Entry* next;
} Entry;

typedef struct {
    int bits, held;
    Entry** heads;
    int unused;
} FineBook;

static unsigned slot_of(const FineBook* b, int code) {
    return ((unsigned)code * 2654435761u) >> (32 - b->bits);
}

static Entry** link_of(FineBook* b, int code) {
    Entry** link = &b->heads[slot_of(b, code)];
    while (*link && (*link)->code != code) link = &(*link)->next;
    return link;
}

static void grow(FineBook* b) {
    Entry** old = b->heads;
    int size = 1 << b->bits;
    b->bits++;
    b->heads = (Entry**)calloc((size_t)size * 2, sizeof(Entry*));
    for (int i = 0; i < size; i++) {
        Entry* e = old[i];
        while (e) {
            Entry* next = e->next;
            unsigned s = slot_of(b, e->code);
            e->next = b->heads[s];
            b->heads[s] = e;
            e = next;
        }
    }
    free(old);
}

void book_init(FineBook* b) {
    b->bits = 3;
    b->held = 0;
    b->heads = (Entry**)calloc(8, sizeof(Entry*));
}

int book_put(FineBook* b, int code, int fine) {
    Entry** link = link_of(b, code);
    if (*link) {
        int old = (*link)->fine;
        (*link)->fine = fine;
        return old;
    }
    Entry* e = (Entry*)malloc(sizeof(Entry));
    e->code = code;
    e->fine = fine;
    e->next = NULL;
    *link = e;
    b->held++;
    if (b->held * 4 > (1 << b->bits) * 3) grow(b);
    return -1;
}

int book_get(FineBook* b, int code) {
    Entry** link = link_of(b, code);
    return *link ? (*link)->fine : -1;
}

int book_remove(FineBook* b, int code) {
    Entry** link = link_of(b, code);
    if (!*link) return -1;
    Entry* e = *link;
    int old = e->fine;
    *link = e->next;
    free(e);
    b->held--;
    return old;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    FineBook book;
    book_init(&book);
    while (q--) {
        char op[8];
        int code, fine;
        scanf("%7s %d", op, &code);
        if (op[0] == 'p') {
            scanf("%d", &fine);
            printf("%d\n", book_put(&book, code, fine));
        } else if (op[0] == 'g') {
            printf("%d\n", book_get(&book, code));
        } else {
            printf("%d\n", book_remove(&book, code));
        }
    }
    return 0;
}
