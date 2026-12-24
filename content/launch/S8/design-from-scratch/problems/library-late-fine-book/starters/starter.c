#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Entry {
    int code, fine;
    struct Entry* next;
} Entry;

typedef struct {
    int unused;
} FineBook;


void book_init(FineBook* b) {
    b->unused = 0;
}

int book_put(FineBook* b, int code, int fine) {
    return -1;
}

int book_get(FineBook* b, int code) {
    return -1;
}

int book_remove(FineBook* b, int code) {
    return -1;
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
