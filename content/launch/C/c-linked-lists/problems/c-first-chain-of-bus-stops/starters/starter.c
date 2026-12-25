#include <stdio.h>
#include <stdlib.h>

struct Stop {
    int code;
    struct Stop *next;
};

// TODO: write add_stop and count_stops
struct Stop *add_stop(struct Stop *head, int code) {
    return head;
}
int count_stops(const struct Stop *head) {
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    struct Stop *route[2] = {NULL, NULL};
    for (int i = 0; i < q; i++) {
        int r, code;
        if (scanf("%d %d", &r, &code) != 2) return 0;
        route[r - 1] = add_stop(route[r - 1], code);
    }
    for (int r = 0; r < 2; r++) {
        printf("%d:", count_stops(route[r]));
        int seen = 0;
        struct Stop *p = route[r];
        while (p != NULL && seen <= q) {
            printf(" %d", p->code);
            p = p->next;
            seen++;
        }
        printf("\n");
        for (p = route[r]; p != NULL && seen > 0; seen--) {
            struct Stop *after = p->next;
            free(p);
            p = after;
        }
    }
    return 0;
}
