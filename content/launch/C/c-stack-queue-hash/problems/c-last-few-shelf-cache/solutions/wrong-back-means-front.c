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

static unsigned slot(int x) {
    return ((unsigned)x * 2654435761u) >> 16;
}

static Node *lookup(Shelf *s, int x) {
    Node *p = s->bucket[slot(x)];
    while (p != NULL && p->x != x) p = p->chain;
    return p;
}

static void forget(Shelf *s, Node *n) {
    Node **at = &s->bucket[slot(n->x)];
    while (*at != n) at = &(*at)->chain;
    *at = n->chain;
}

static void unhook(Shelf *s, Node *n) {
    if (n->prev) n->prev->next = n->next;
    else s->front = n->next;
    if (n->next) n->next->prev = n->prev;
    else s->back = n->prev;
}

static void pushFront(Shelf *s, Node *n) {
    n->prev = NULL;
    n->next = s->front;
    if (s->front) s->front->prev = n;
    else s->back = n;
    s->front = n;
}

static void pushBack(Shelf *s, Node *n) {
    n->next = NULL;
    n->prev = s->back;
    if (s->back) s->back->next = n;
    else s->front = n;
    s->back = n;
}

int ask(Shelf *s, int x) {
    Node *n = lookup(s, x);
    if (n != NULL) {
        unhook(s, n);
        pushFront(s, n);
        return -1;
    }
    int gone = 0;
    if (s->size == s->cap) {
        Node *old = s->back;
        gone = old->x;
        unhook(s, old);
        forget(s, old);
        free(old);
        s->size--;
    }
    n = malloc(sizeof *n);
    n->x = x;
    n->chain = s->bucket[slot(x)];
    s->bucket[slot(x)] = n;
    pushFront(s, n);
    s->size++;
    return gone;
}

void sendBack(Shelf *s, int x) {
    Node *n = lookup(s, x);
    if (n != NULL) {
        unhook(s, n);
        pushFront(s, n);
    }
}

void discard(Shelf *s, int x) {
    Node *n = lookup(s, x);
    if (n != NULL) {
        unhook(s, n);
        forget(s, n);
        free(n);
        s->size--;
    }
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
