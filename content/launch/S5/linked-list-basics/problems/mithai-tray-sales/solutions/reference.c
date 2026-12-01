#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the next node of node i; node 0 is null.
   Slot dummy = n + 1 is a spare node: a dummy in front of the head. */
int delete_at(int *nxt, int n, int head, int p) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int prev = dummy;
    /* Walk p - 1 steps: prev stops on the node just before position p. */
    for (int s = 0; s < p - 1; s++) prev = nxt[prev];
    int gone = nxt[prev];
    nxt[prev] = nxt[gone];
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, q;
        scanf("%d %d", &n, &q);
        int *val = calloc(n + 2, sizeof(int));
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) {
            scanf("%d", &val[i]);
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = 1;
        for (int j = 0; j < q; j++) {
            int p;
            scanf("%d", &p);
            head = delete_at(nxt, n, head, p);
        }
        if (head == 0) {
            printf("EMPTY\n");
        } else {
            for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
        }
        free(val);
        free(nxt);
    }
    return 0;
}
