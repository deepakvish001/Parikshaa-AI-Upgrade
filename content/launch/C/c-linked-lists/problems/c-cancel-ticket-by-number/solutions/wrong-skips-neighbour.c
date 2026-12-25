#include <stdio.h>
#include <stdlib.h>

struct Ticket {
    int seat;
    struct Ticket *next;
};

static int held = 0;

struct Ticket *make_ticket(int seat) {
    struct Ticket *t = malloc(sizeof *t);
    if (t == NULL) exit(1);
    t->seat = seat;
    t->next = NULL;
    held++;
    return t;
}

void drop_ticket(struct Ticket *t) {
    held--;
    free(t);
}

struct Ticket *cancel_number(struct Ticket *head, int seat) {
    while (head != NULL && head->seat == seat) {
        struct Ticket *gone = head;
        head = head->next;
        drop_ticket(gone);
    }
    struct Ticket *p = head;
    while (p != NULL && p->next != NULL) {
        if (p->next->seat == seat) {
            struct Ticket *gone = p->next;
            p->next = gone->next;
            drop_ticket(gone);
            p = p->next;
        } else {
            p = p->next;
        }
    }
    return head;
}

struct Ticket *cancel_place(struct Ticket *head, int k) {
    if (head == NULL) return head;
    if (k == 1) {
        struct Ticket *rest = head->next;
        drop_ticket(head);
        return rest;
    }
    struct Ticket *p = head;
    for (int i = 1; i < k - 1 && p->next != NULL; i++) p = p->next;
    if (p->next != NULL) {
        struct Ticket *gone = p->next;
        p->next = gone->next;
        drop_ticket(gone);
    }
    return head;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    struct Ticket *head = NULL, *tail = NULL;
    for (int i = 0; i < n; i++) {
        int seat;
        if (scanf("%d", &seat) != 1) return 0;
        struct Ticket *t = make_ticket(seat);
        if (tail == NULL) head = t;
        else tail->next = t;
        tail = t;
    }
    for (int i = 0; i < q; i++) {
        char op;
        int x;
        if (scanf(" %c %d", &op, &x) != 2) return 0;
        if (op == 'T') head = cancel_number(head, x);
        else head = cancel_place(head, x);
        int left = 0;
        for (struct Ticket *p = head; p != NULL && left <= n; p = p->next) left++;
        printf("%d %d\n", left, head != NULL ? head->seat : -1);
    }
    printf("held %d\n", held);
    int shown = 0;
    for (struct Ticket *p = head; p != NULL && shown <= n; p = p->next) {
        printf("%s%d", shown ? " " : "", p->seat);
        shown++;
    }
    printf("\n");
    return 0;
}
