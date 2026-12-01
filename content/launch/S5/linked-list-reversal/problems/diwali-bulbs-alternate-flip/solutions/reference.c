#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the bulb after bulb i (0 = none). Flip group 1, keep group 2, flip group 3, ... (groups of k from
   the front; a short last group follows the same turn). Slot 0 is the dummy before bulb 1. */
int flip_alternate(int *nxt, int head, int k) {
    nxt[0] = head;
    int group_prev = 0, flip = 1;
    while (nxt[group_prev] != 0) {
        if (flip) {
            int first = nxt[group_prev], prev = 0, cur = first, count = 0;
            while (cur != 0 && count < k) {
                int after = nxt[cur];
                nxt[cur] = prev;
                prev = cur;
                cur = after;
                count++;
            }
            nxt[group_prev] = prev;
            nxt[first] = cur;
            group_prev = first;
        } else {
            for (int count = 0; nxt[group_prev] != 0 && count < k; count++) group_prev = nxt[group_prev];
        }
        flip = !flip;
    }
    return nxt[0];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k, head;
        scanf("%d %d %d", &n, &k, &head);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = flip_alternate(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
