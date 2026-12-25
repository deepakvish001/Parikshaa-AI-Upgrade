#include <stdio.h>
#include <stdlib.h>

struct node {
    int pin;
    int tag;
    struct node *next;
};

static long freed = 0;
static void counted_free(void *p) {
    freed++;
    free(p);
}
#define free counted_free

int strike(struct node **head, int pin) {
    int gone = 0;
    struct node **link = head;
    while (*link != NULL) {
        struct node *cur = *link;
        if (cur->pin == pin) {
            *link = cur->next;
            free(cur);
            gone++;
            if (*link != NULL) link = &(*link)->next;
        } else {
            link = &cur->next;
        }
    }
    return gone;
}

#undef free

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    struct node **all = malloc(n * sizeof *all);
    int *pins = malloc(n * sizeof *pins);
    int *alive = malloc(n * sizeof *alive);
    struct node *head = NULL, **end = &head;
    for (int i = 0; i < n; i++) {
        struct node *p = malloc(sizeof *p);
        scanf("%d", &pins[i]);
        p->pin = pins[i];
        p->tag = i + 1;
        p->next = NULL;
        all[i] = p;
        alive[i] = 1;
        *end = p;
        end = &p->next;
    }
    int left = n;
    while (q--) {
        int pin;
        scanf("%d", &pin);
        int expect = 0;
        for (int i = 0; i < n; i++) {
            if (alive[i] && pins[i] == pin) {
                alive[i] = 0;
                expect++;
            }
        }
        left -= expect;
        long before = freed;
        int gone = strike(&head, pin);
        if (freed - before != expect) {
            printf("broken\n");
            return 0;
        }
        /* every node that must stay is still linked, in order */
        struct node *p = head;
        for (int i = 0; i < n; i++) {
            if (!alive[i]) continue;
            if (p != all[i] || p->pin != pins[i] || p->tag != i + 1) {
                printf("broken\n");
                return 0;
            }
            p = p->next;
        }
        if (p != NULL) {
            printf("broken\n");
            return 0;
        }
        printf("%d %d\n", gone, left);
    }
    if (head == NULL) printf("empty");
    for (struct node *p = head; p != NULL; p = p->next) printf("%s%d", p == head ? "" : " ", p->tag);
    printf("\n");
    while (head != NULL) {
        struct node *next = head->next;
        free(head);
        head = next;
    }
    free(all);
    free(pins);
    free(alive);
    return 0;
}
