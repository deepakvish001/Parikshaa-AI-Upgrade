#include <stdio.h>
#include <stdlib.h>

/* The pool: node i has value val[i] and next nxt[i]; node 0 is null. */
static int val[50001], nxt[50001];
static int used;

/* Make a new node with value v in front of the list that starts at head. Return the new head. */
int push_front(int head, int v) {
    int node = ++used; /* the next free slot of the pool */
    val[node] = v;
    nxt[node] = head; /* the new node points to the old first node (0 if the list was empty) */
    return node;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        used = 0;
        int head = 0;
        for (int i = 0; i < n; i++) {
            int v;
            scanf("%d", &v);
            head = push_front(head, v);
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
    }
    return 0;
}
