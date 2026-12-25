#include <stdio.h>
#include <stdlib.h>

struct node {
    int id;
    struct node *prev;
    struct node *next;
};

struct list {
    struct node *head;
    struct node *tail;
};

void insert_after(struct list *l, struct node *at, struct node *x) {
    if (at == NULL) at = l->tail;
    struct node *after = at != NULL ? at->next : l->head;
    x->prev = at;
    x->next = after;
    if (at != NULL) at->next = x;
    else l->head = x;
    if (after != NULL) after->prev = x;
    else l->tail = x;
}

void take_out(struct list *l, struct node *x) {
    if (x->prev != NULL) x->prev->next = x->next;
    else l->head = x->next;
    if (x->next != NULL) x->next->prev = x->prev;
    else l->tail = x->prev;
}

void move_after(struct list *l, struct node *x, struct node *at) {
    if (x == at) return;
    take_out(l, x);
    insert_after(l, at, x);
}

#define MAXID 30000
static struct node *byid[MAXID + 1];
static int seq[MAXID + 1];

static void walk(const struct list *l, int live, int forward) {
    int m = 0;
    struct node *p = forward ? l->head : l->tail;
    struct node *before = NULL;
    while (p != NULL && m <= live) {
        if (p->id < 1 || p->id > MAXID || byid[p->id] != p) break;
        if ((forward ? p->prev : p->next) != before) break;
        seq[m++] = p->id;
        before = p;
        p = forward ? p->next : p->prev;
    }
    if (p != NULL || m != live) {
        printf("broken\n");
        return;
    }
    if (m == 0) printf("empty");
    for (int i = 0; i < m; i++) printf("%s%d", i ? " " : "", seq[i]);
    printf("\n");
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    struct list l = {NULL, NULL};
    int live = 0;
    while (q--) {
        char op;
        int x, y;
        scanf(" %c", &op);
        if (op == 'A') {
            scanf("%d %d", &x, &y);
            struct node *p = malloc(sizeof *p);
            p->id = x;
            p->prev = NULL;
            p->next = NULL;
            byid[x] = p;
            insert_after(&l, y ? byid[y] : NULL, p);
            live++;
        } else if (op == 'D') {
            scanf("%d", &x);
            take_out(&l, byid[x]);
            free(byid[x]);
            byid[x] = NULL;
            live--;
        } else if (op == 'M') {
            scanf("%d %d", &x, &y);
            move_after(&l, byid[x], y ? byid[y] : NULL);
        } else {
            int h = l.head != NULL ? l.head->id : 0;
            int t = l.tail != NULL ? l.tail->id : 0;
            printf("%d %d\n", h, t);
        }
    }
    walk(&l, live, 1);
    walk(&l, live, 0);
    for (int i = 1; i <= MAXID; i++) free(byid[i]);
    return 0;
}
