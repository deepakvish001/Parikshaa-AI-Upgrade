#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int id, num;
    struct Node *next;
} Node;

typedef struct {
    Node **head;
    int m, ids;
} Book;

static void grow(Book *b) {
    int m = 2 * b->m + 1;
    Node **head = calloc(m, sizeof *head);
    for (int i = 0; i < b->m; i++) {
        Node *p = b->head[i];
        while (p != NULL) {
            Node *next = p->next;
            Node **t = &head[p->id % m];
            while (*t) t = &(*t)->next;
            p->next = NULL;
            *t = p;
            p = next;
        }
    }
    free(b->head);
    b->head = head;
    b->m = m;
}

int putNumber(Book *b, int id, int num) {
    for (Node *p = b->head[id % b->m]; p != NULL; p = p->next) {
        if (p->id == id) {
            p->num = num;
            return 0;
        }
    }
    Node *p = malloc(sizeof *p);
    p->id = id;
    p->num = num;
    p->next = b->head[id % b->m];
    b->head[id % b->m] = p;
    b->ids++;
    if (b->ids > 2 * b->m) {
        grow(b);
        return b->m;
    }
    return 0;
}

int findNumber(const Book *b, int id, int *pos) {
    int at = 1;
    for (Node *p = b->head[id % b->m]; p != NULL; p = p->next, at++) {
        if (p->id == id) {
            *pos = at;
            return p->num;
        }
    }
    return -1;
}

int main(void) {
    Book b;
    b.m = 1;
    b.ids = 0;
    b.head = calloc(1, sizeof *b.head);
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int kind, id, num, pos = 0;
        if (scanf("%d %d", &kind, &id) != 2) return 0;
        if (kind == 1) {
            if (scanf("%d", &num) != 1) return 0;
            int m = putNumber(&b, id, num);
            if (m) printf("grow %d\n", m);
        } else {
            num = findNumber(&b, id, &pos);
            if (num < 0) printf("-1\n");
            else printf("%d %d\n", num, pos);
        }
    }
    printf("ids %d buckets %d\n", b.ids, b.m);
    return 0;
}
