#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
   Slot n + 1 is a dummy in front of the first order, so removing the first order needs no special case. */
int remove_kth_from_end(int *nxt, int n, int head, int k) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int lead = dummy, trail = dummy;
    /* Open a gap of k between trail and lead. */
    for (int i = 0; i < k; i++) lead = nxt[lead];
    /* Stop when lead is ON the last order: then trail is just before the k-th from the end. */
    while (nxt[lead] != 0) {
        trail = nxt[trail];
        lead = nxt[lead];
    }
    nxt[trail] = nxt[nxt[trail]];
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head, k;
        scanf("%d %d %d", &n, &head, &k);
        int *val = calloc(n + 2, sizeof(int));
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = remove_kth_from_end(nxt, n, head, k);
        if (head == 0) printf("empty\n");
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
        free(val);
        free(nxt);
    }
    return 0;
}
