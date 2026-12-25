#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct NameBook NameBook;

struct NameBook { int unused; };

NameBook* book_new(void) {
    /* TODO: your code here */
    return calloc(1, sizeof(NameBook));
}

void book_add(NameBook* book, const char* word) {
    /* TODO: your code here */
}

int book_has(const NameBook* book, const char* pattern) {
    /* TODO: your code here */
    return 0;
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
