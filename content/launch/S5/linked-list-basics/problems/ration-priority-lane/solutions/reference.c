#include <stdio.h>
#include <string.h>

/* The pool: node i has card number val[i] and next node nxt[i]; node 0 is null.
   head is the person at the counter, tail the last person in the line (0 when the line is empty). */
static int val[50001], nxt[50001];
static int used;

int new_node(int v, int next) {
    used++;
    val[used] = v;
    nxt[used] = next;
    return used;
}

void join(int *head, int *tail, int v) {
    int node = new_node(v, 0); /* the new person is the last one: next is null */
    if (*head == 0) *head = node;
    else nxt[*tail] = node;
    *tail = node;
}

void vip(int *head, int *tail, int v) {
    int node = new_node(v, *head); /* the new person stands in front of the old first person */
    *head = node;
    if (*tail == 0) *tail = node; /* the line was empty: the new person is also the last */
}

/* Returns the card served, or 0 when the line is empty. */
int serve(int *head, int *tail) {
    if (*head == 0) return 0;
    int node = *head;
    *head = nxt[node];
    if (*head == 0) *tail = 0;
    return val[node];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char op[8];
    while (t--) {
        int q;
        scanf("%d", &q);
        used = 0;
        int head = 0, tail = 0;
        while (q--) {
            scanf("%7s", op);
            if (strcmp(op, "join") == 0) {
                int v;
                scanf("%d", &v);
                join(&head, &tail, v);
            } else if (strcmp(op, "vip") == 0) {
                int v;
                scanf("%d", &v);
                vip(&head, &tail, v);
            } else {
                int got = serve(&head, &tail);
                if (got != 0) printf("%d\n", got);
                else printf("empty\n");
            }
        }
        if (head == 0) printf("empty\n");
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
    }
    return 0;
}
