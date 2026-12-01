#include <stdio.h>
#include <string.h>

/* The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none). The arrays have
   room for 2n + 1 nodes. Make a deep copy as nodes n+1..2n: the k-th card of the list
   (k = 0 for the head) becomes node n + 1 + k. Every arrow of the copy must point into the copy. */
#define MAXN 25005
static int val[2 * MAXN], nxt[2 * MAXN], bud[2 * MAXN], new_id[MAXN];

void copy_roster(int n, int head) {
    /* Pass 1: give every card the id of its copy; new_id is the map old -> copy, 0 -> 0. */
    int k = 0;
    for (int p = head; p != 0; p = nxt[p]) {
        new_id[p] = n + 1 + k;
        k++;
    }
    /* Pass 2: fill each copy with the value and the translated next and buddy arrows. */
    for (int p = head; p != 0; p = nxt[p]) {
        int copy = new_id[p];
        val[copy] = val[p];
        nxt[copy] = new_id[nxt[p]];
        bud[copy] = new_id[bud[p]];
    }
}

int main(void) {
    int n, head, q;
    if (scanf("%d %d", &n, &head) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &bud[i]);
    new_id[0] = 0;
    copy_roster(n, head);
    scanf("%d", &q);
    char op[10];
    for (int i = 0; i < q; i++) {
        int x, y;
        scanf("%9s %d", op, &x);
        if (strcmp(op, "val") == 0) printf("%d\n", val[x]);
        else if (strcmp(op, "bud") == 0) printf("%d\n", bud[x]);
        else if (strcmp(op, "nxt") == 0) printf("%d\n", nxt[x]);
        else if (strcmp(op, "setval") == 0) { scanf("%d", &y); val[x] = y; }
        else { scanf("%d", &y); bud[x] = y; }
    }
    return 0;
}
