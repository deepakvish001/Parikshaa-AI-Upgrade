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

int putNumber(Book *b, int id, int num) {
    // TODO: your code here
    return 0;
}

int findNumber(const Book *b, int id, int *pos) {
    // TODO: your code here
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
