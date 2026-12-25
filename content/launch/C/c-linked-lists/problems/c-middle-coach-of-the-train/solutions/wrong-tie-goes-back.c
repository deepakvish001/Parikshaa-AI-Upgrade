#include <stdio.h>
#include <stdlib.h>

struct Coach {
    int number;
    int people;
    struct Coach *next;
};

int count_coaches(const struct Coach *head) {
    int total = 0;
    while (head != NULL) {
        total++;
        head = head->next;
    }
    return total;
}

const struct Coach *pantry_coach(const struct Coach *head) {
    int n = count_coaches(head);
    if (n == 0) return NULL;
    const struct Coach *p = head;
    for (int i = 1; i < (n + 1) / 2; i++) p = p->next;
    if (n % 2 == 0 && p->next->people >= p->people) p = p->next;
    return p;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        struct Coach *head = NULL, *tail = NULL;
        for (int i = 0; i < n; i++) {
            struct Coach *c = malloc(sizeof *c);
            if (c == NULL || scanf("%d %d", &c->number, &c->people) != 2) return 1;
            c->next = NULL;
            if (tail == NULL) head = c;
            else tail->next = c;
            tail = c;
        }
        int total = count_coaches(head);
        const struct Coach *chosen = pantry_coach(head);
        int place = 1;
        const struct Coach *p = head;
        while (p != NULL && p != chosen) {
            p = p->next;
            place++;
        }
        if (chosen == NULL || p == NULL) printf("%d none\n", total);
        else printf("%d %d %d %d\n", total, place, chosen->number, chosen->people);
        while (head != NULL) {
            struct Coach *after = head->next;
            free(head);
            head = after;
        }
    }
    return 0;
}
