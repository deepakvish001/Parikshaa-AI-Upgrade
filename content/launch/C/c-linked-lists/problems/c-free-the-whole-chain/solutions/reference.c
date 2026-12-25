#include <stdio.h>
#include <stdlib.h>

struct Stop {
    int code;
    struct Stop *next;
};

static int in_use = 0;

struct Stop *make_stop(int code) {
    struct Stop *s = malloc(sizeof *s);
    if (s == NULL) exit(1);
    s->code = code;
    s->next = NULL;
    in_use++;
    return s;
}

void drop_stop(struct Stop *s) {
    in_use--;
    free(s);
}

struct Stop *add_stop(struct Stop *head, int code) {
    struct Stop *fresh = make_stop(code);
    if (head == NULL) return fresh;
    struct Stop *p = head;
    while (p->next != NULL) p = p->next;
    p->next = fresh;
    return head;
}

static void drop_all(struct Stop *p) {
    while (p != NULL) {
        struct Stop *after = p->next;
        drop_stop(p);
        p = after;
    }
}

struct Stop *keep_first(struct Stop *head, int k) {
    if (k == 0) {
        drop_all(head);
        return NULL;
    }
    struct Stop *p = head;
    for (int i = 1; i < k && p != NULL; i++) p = p->next;
    if (p != NULL) {
        drop_all(p->next);
        p->next = NULL;
    }
    return head;
}

int main(void) {
    int r, q;
    if (scanf("%d %d", &r, &q) != 2) return 0;
    struct Stop *route[10] = {NULL};
    for (int j = 0; j < q; j++) {
        char op;
        int i, x;
        if (scanf(" %c %d %d", &op, &i, &x) != 3) return 0;
        if (op == 'A') route[i - 1] = add_stop(route[i - 1], x);
        else route[i - 1] = keep_first(route[i - 1], x);
        int last = -1, seen = 0;
        for (struct Stop *p = route[i - 1]; p != NULL && seen <= q; p = p->next, seen++) last = p->code;
        printf("%d %d\n", in_use, last);
    }
    for (int i = 0; i < r; i++) route[i] = keep_first(route[i], 0);
    printf("left %d\n", in_use);
    return 0;
}
