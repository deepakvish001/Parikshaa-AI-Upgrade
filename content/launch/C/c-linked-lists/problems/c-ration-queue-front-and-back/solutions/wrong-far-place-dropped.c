#include <stdio.h>
#include <stdlib.h>

struct Person {
    int token;
    struct Person *next;
};

static struct Person *make_person(int token, struct Person *behind) {
    struct Person *fresh = malloc(sizeof *fresh);
    if (fresh == NULL) exit(1);
    fresh->token = token;
    fresh->next = behind;
    return fresh;
}

struct Person *push_front(struct Person *head, int token) {
    return make_person(token, head);
}

struct Person *push_back(struct Person *head, int token) {
    struct Person *fresh = make_person(token, NULL);
    if (head == NULL) return fresh;
    struct Person *p = head;
    while (p->next != NULL) p = p->next;
    p->next = fresh;
    return head;
}

struct Person *insert_at(struct Person *head, int k, int token) {
    if (k == 1 || head == NULL) return push_front(head, token);
    struct Person *p = head;
    for (int i = 1; i < k - 1 && p != NULL; i++) p = p->next;
    if (p == NULL) return head;
    p->next = make_person(token, p->next);
    return head;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    struct Person *head = NULL;
    for (int i = 0; i < q; i++) {
        char op;
        int k = 0, token;
        if (scanf(" %c", &op) != 1) return 0;
        if (op == 'P' && scanf("%d", &k) != 1) return 0;
        if (scanf("%d", &token) != 1) return 0;
        if (op == 'F') head = push_front(head, token);
        else if (op == 'B') head = push_back(head, token);
        else head = insert_at(head, k, token);
        if (head == NULL) {
            printf("empty\n");
            continue;
        }
        struct Person *last = head;
        for (int s = 0; s < q && last->next != NULL; s++) last = last->next;
        printf("%d %d\n", head->token, last->token);
    }
    int shown = 0;
    while (head != NULL && shown <= q) {
        struct Person *behind = head->next;
        printf("%s%d", shown ? " " : "", head->token);
        free(head);
        head = behind;
        shown++;
    }
    printf("\n");
    return 0;
}
