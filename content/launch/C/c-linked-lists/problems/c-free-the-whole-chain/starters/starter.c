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

// TODO: write add_stop and keep_first; use make_stop and drop_stop
struct Stop *add_stop(struct Stop *head, int code) {
    return head;
}
struct Stop *keep_first(struct Stop *head, int k) {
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
