#include <stdio.h>
#include <stdlib.h>

struct node {
    int code;
    int tag;
    struct node *next;
};

struct node *turn_blocks(struct node *head, int k) {
    struct node **link = &head;
    int turn = 1;
    while (*link != NULL) {
        int have = 0;
        for (struct node *p = *link; p != NULL && have < k; p = p->next) have++;
        if (have < k) break;
        if (turn) {
            struct node *first = *link, *cur = *link, *done = NULL;
            for (int i = 0; i < k && cur != NULL; i++) {
                struct node *after = cur->next;
                cur->next = done;
                done = cur;
                cur = after;
            }
            *link = done;
            first->next = cur;
            link = &first->next;
        } else {
            for (int i = 0; i < k && *link != NULL; i++)
                link = &(*link)->next;
        }
        turn = !turn;
    }
    return head;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    struct node **all = malloc(n * sizeof *all);
    struct node **seq = malloc(n * sizeof *seq);
    int *codes = malloc(n * sizeof *codes);
    struct node *head = NULL, **end = &head;
    for (int i = 0; i < n; i++) {
        struct node *p = malloc(sizeof *p);
        scanf("%d", &codes[i]);
        p->code = codes[i];
        p->tag = i + 1;
        p->next = NULL;
        all[i] = p;
        *end = p;
        end = &p->next;
    }
    head = turn_blocks(head, k);
    int m = 0, ok = 1;
    for (struct node *p = head; p != NULL; p = p->next) {
        if (m == n || p->tag < 1 || p->tag > n || all[p->tag - 1] != p || p->code != codes[p->tag - 1]) {
            ok = 0;
            break;
        }
        seq[m++] = p;
    }
    if (!ok || m != n) {
        printf("broken\n");
    } else {
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", seq[i]->code);
        printf("\n");
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", seq[i]->tag);
        printf("\n");
    }
    for (int i = 0; i < n; i++) free(all[i]);
    free(all);
    free(seq);
    free(codes);
    return 0;
}
