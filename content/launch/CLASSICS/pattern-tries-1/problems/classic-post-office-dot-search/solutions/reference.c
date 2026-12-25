#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct NameBook NameBook;

struct NameBook {
    int (*child)[26];
    char* is_end;
    int used, room;
};

static int walk(const NameBook* book, int node, const char* pattern) {
    if (!*pattern) return book->is_end[node];
    if (*pattern != '.') {
        int next = book->child[node][*pattern - 'a'];
        return next && walk(book, next, pattern + 1);
    }
    for (int c = 0; c < 26; c++) {
        int next = book->child[node][c];
        if (next && walk(book, next, pattern + 1)) return 1;
    }
    return 0;
}

NameBook* book_new(void) {
    NameBook* book = (NameBook*)malloc(sizeof(NameBook));
    book->room = 1024;
    book->used = 1;
    book->child = calloc(book->room, sizeof(*book->child));
    book->is_end = (char*)calloc(book->room, 1);
    return book;
}

void book_add(NameBook* book, const char* word) {
    int node = 0;
    for (; *word; word++) {
        int c = *word - 'a';
        if (!book->child[node][c]) {
            if (book->used == book->room) {
                int more = book->room * 2;
                book->child = realloc(book->child, more * sizeof(*book->child));
                book->is_end = (char*)realloc(book->is_end, more);
                memset(book->child + book->room, 0, book->room * sizeof(*book->child));
                memset(book->is_end + book->room, 0, book->room);
                book->room = more;
            }
            book->child[node][c] = book->used++;
        }
        node = book->child[node][c];
    }
    book->is_end[node] = 1;
}

int book_has(const NameBook* book, const char* pattern) {
    return walk(book, 0, pattern);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    NameBook* book = book_new();
    char op[8], text[32];
    while (q--) {
        if (scanf("%7s %31s", op, text) != 2) return 0;
        if (op[0] == 'a') book_add(book, text);
        else puts(book_has(book, text) ? "yes" : "no");
    }
    return 0;
}
