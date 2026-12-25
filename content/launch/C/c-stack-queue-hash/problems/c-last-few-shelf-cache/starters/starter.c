#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BUCKETS 65536

typedef struct Node {
    int x;
    struct Node *prev, *next, *chain;
} Node;

typedef struct {
    Node *front, *back;
    Node *bucket[BUCKETS];
    int size, cap;
} Shelf;

// TODO: add your helper functions here

int ask(Shelf *s, int x) {
    // TODO: your code here
    return 0;
}

void sendBack(Shelf *s, int x) {
    // TODO: your code here
}

void discard(Shelf *s, int x) {
    // TODO: your code here
}

static Shelf shelf;

int main(void) {
    int q;
    if (scanf("%d %d", &shelf.cap, &q) != 2) return 0;
    while (q--) {
        int kind, x;
        if (scanf("%d %d", &kind, &x) != 2) return 0;
        if (kind == 1) printf("%d\n", ask(&shelf, x));
        else if (kind == 2) sendBack(&shelf, x);
        else discard(&shelf, x);
    }
    if (shelf.front == NULL) printf("empty");
    for (Node *p = shelf.front; p != NULL; p = p->next) printf("%s%d", p == shelf.front ? "" : " ", p->x);
    printf("\n");
    return 0;
}
