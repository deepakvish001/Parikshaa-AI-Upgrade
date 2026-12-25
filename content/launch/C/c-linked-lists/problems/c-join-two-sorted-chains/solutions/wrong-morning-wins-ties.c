#include <stdio.h>
#include <stdlib.h>

struct node {
    int round;
    int tag;
    struct node *next;
};

struct node *join_chains(struct node *morning, struct node *express) {
    struct node *head = NULL;
    struct node **end = &head;
    while (morning != NULL && express != NULL) {
        if (morning->round <= express->round) {
            *end = morning;
            morning = morning->next;
        } else {
            *end = express;
            express = express->next;
        }
        end = &(*end)->next;
    }
    *end = morning != NULL ? morning : express;
    return head;
}

static struct node **all;
static int *rounds;

static struct node *make(int count, int first) {
    struct node *head = NULL, **end = &head;
    for (int i = first; i < first + count; i++) {
        struct node *p = malloc(sizeof *p);
        scanf("%d", &rounds[i]);
        p->round = rounds[i];
        p->tag = i + 1;
        p->next = NULL;
        all[i] = p;
        *end = p;
        end = &p->next;
    }
    return head;
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    all = malloc(50001 * sizeof *all);
    rounds = malloc(50001 * sizeof *rounds);
    struct node *a = make(n, 0);
    if (scanf("%d", &m) != 1) return 0;
    int total = n + m;
    struct node **seq = malloc((total + 1) * sizeof *seq);
    char *seen = calloc(total + 1, 1);
    struct node *b = make(m, n);
    struct node *head = join_chains(a, b);
    int got = 0, ok = 1;
    for (struct node *p = head; p != NULL; p = p->next) {
        int t = -1;
        if (got < total && p->tag >= 1 && p->tag <= total) t = p->tag - 1;
        if (t < 0 || all[t] != p || seen[t] || p->round != rounds[t]) {
            ok = 0;
            break;
        }
        seen[t] = 1;
        seq[got++] = p;
    }
    if (!ok || got != total) {
        printf("broken\n");
    } else if (total == 0) {
        printf("empty\n");
    } else {
        for (int i = 0; i < total; i++) printf("%s%d", i ? " " : "", seq[i]->round);
        printf("\n");
        for (int i = 0; i < total; i++) printf("%s%d", i ? " " : "", seq[i]->tag);
        printf("\n");
    }
    for (int i = 0; i < total; i++) free(all[i]);
    free(all);
    free(rounds);
    free(seq);
    free(seen);
    return 0;
}
