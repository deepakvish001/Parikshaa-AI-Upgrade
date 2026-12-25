#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int *books; int len; int cap; } Shelf;
typedef struct { Shelf *shelves; int n; int cap; } Rack;

void newShelf(Rack *r) {
    if (r->n == r->cap) {
        int cap = r->cap ? r->cap * 2 : 2;
        Shelf *bigger = realloc(r->shelves, cap * sizeof *bigger);
        if (!bigger) exit(1);
        r->shelves = bigger;
        r->cap = cap;
    }
    Shelf empty = {NULL, 0, 0};
    r->shelves[r->n++] = empty;
}

void putBook(Rack *r, int i, int book) {
    Shelf *s = &r->shelves[i];
    if (s->len == s->cap) {
        int cap = s->cap ? s->cap * 2 : 2;
        int *bigger = realloc(s->books, cap * sizeof *bigger);
        if (!bigger) exit(1);
        s->books = bigger;
        s->cap = cap;
    }
    s->books[s->len++] = book;
}

int takeBook(Rack *r, int i) {
    Shelf *s = &r->shelves[i];
    return s->len ? s->books[--s->len] : -1;
}

void removeShelf(Rack *r, int i) {
    free(r->shelves[i].books);
    for (int j = i; j + 1 < r->n; j++) r->shelves[j] = r->shelves[j + 1];
    r->n--;
}

void swapShelves(Rack *r, int i, int k) {
    Shelf *a = &r->shelves[i], *b = &r->shelves[k];
    for (int j = 0; j < a->len && j < b->len; j++) {
        int t = a->books[j];
        a->books[j] = b->books[j];
        b->books[j] = t;
    }
}

void freeRack(Rack *r) {
    for (int i = 0; i < r->n; i++) free(r->shelves[i].books);
    free(r->shelves);
    r->shelves = NULL;
    r->n = 0;
    r->cap = 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Rack r = {NULL, 0, 0};
    while (q--) {
        char cmd[16];
        int i, x = 0;
        if (scanf("%15s", cmd) != 1) break;
        if (strcmp(cmd, "new") == 0) {
            newShelf(&r);
            continue;
        }
        if (scanf("%d", &i) != 1) break;
        int two = strcmp(cmd, "put") == 0 || strcmp(cmd, "swap") == 0;
        if (two && scanf("%d", &x) != 1) break;
        if (i > r.n || (strcmp(cmd, "swap") == 0 && x > r.n)) {
            printf("no shelf\n");
            continue;
        }
        i--;
        if (strcmp(cmd, "put") == 0) putBook(&r, i, x);
        else if (strcmp(cmd, "take") == 0) printf("%d\n", takeBook(&r, i));
        else if (strcmp(cmd, "remove") == 0) removeShelf(&r, i);
        else if (strcmp(cmd, "swap") == 0) swapShelves(&r, i, x - 1);
        else {
            long long sum = 0;
            for (int j = 0; j < r.shelves[i].len; j++) sum += r.shelves[i].books[j];
            printf("%d %lld\n", r.shelves[i].len, sum);
        }
    }
    printf("rack %d\n", r.n);
    for (int i = 0; i < r.n; i++) {
        printf("%d", r.shelves[i].len);
        for (int j = 0; j < r.shelves[i].len; j++) printf(" %d", r.shelves[i].books[j]);
        printf("\n");
    }
    freeRack(&r);
    return 0;
}
