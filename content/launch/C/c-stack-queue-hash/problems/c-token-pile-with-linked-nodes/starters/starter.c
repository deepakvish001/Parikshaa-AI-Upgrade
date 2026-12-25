#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int token;
    struct Node *next;
} Node;

typedef struct {
    Node *top;
    int size;
} Pile;

static int alive = 0;

Node *node_new(int token) {
    Node *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->token = token;
    n->next = NULL;
    alive++;
    return n;
}

void node_free(Node *n) {
    alive--;
    free(n);
}

void pile_push(Pile *p, int token) {
// TODO: your code here
}

int pile_pop(Pile *p, int *token) {
// TODO: your code here
return 0;
}

int pile_move(Pile *from, Pile *to) {
// TODO: your code here
return 0;
}

void pile_clear(Pile *p) {
// TODO: your code here
}

int main(void) {
    Pile pile[2] = {{NULL, 0}, {NULL, 0}};
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int op, p, x = 0;
        if (scanf("%d %d", &op, &p) != 2) return 0;
        Pile *a = &pile[p - 1], *b = &pile[2 - p];
        if (op == 1) {
            if (scanf("%d", &x) != 1) return 0;
            pile_push(a, x);
            printf("%d %d\n", pile[0].size, pile[1].size);
        } else if (op == 2) {
            if (pile_pop(a, &x)) printf("%d\n", x);
            else puts("empty");
        } else {
            Node *old = a->top;
            if (pile_move(a, b) && b->top) printf("%s %d\n", b->top == old ? "moved" : "copied", b->top->token);
            else puts("empty");
        }
    }
    for (int i = 0; i < 2; i++) {
        printf("%d", pile[i].size);
        int seen = 0;
        for (Node *n = pile[i].top; n && seen < 5000; n = n->next, seen++) printf(" %d", n->token);
        printf("\n");
    }
    pile_clear(&pile[0]);
    pile_clear(&pile[1]);
    printf("%d\n", alive);
    return 0;
}
