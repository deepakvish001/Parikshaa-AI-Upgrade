#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and serves as a dummy
   node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
   return the new head. A last student without a partner stays where he is. */
int swap_pairs(int *nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int tail = dummy; /* the last student of the part that is already done */
    while (nxt[tail] != 0 && nxt[nxt[tail]] != 0) {
        int a = nxt[tail];
        int b = nxt[a];
        int after = nxt[b]; /* save the rest of the queue before any arrow changes */
        nxt[tail] = b;
        nxt[b] = a;
        nxt[a] = after;
        tail = a;
    }
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *v = calloc(n + 2, sizeof(int));
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &v[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = swap_pairs(nxt, n, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", v[cur]);
        free(v);
        free(nxt);
    }
    return 0;
}
