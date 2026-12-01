#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the batter after batter i in the order (0 = none). 1 <= k <= length of the order. */
int reverse_first_k(int *nxt, int head, int k) {
    int prev = 0, cur = head;
    for (int step = 0; step < k; step++) {
        int after = nxt[cur]; /* save the rest before this arrow is turned around */
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[head] = cur; /* the old first batter, now k-th, joins the rest */
    return prev;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k, head;
        scanf("%d %d %d", &n, &k, &head);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = reverse_first_k(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
