#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the book after book i (0 = none). Slot 0 is the dummy: nxt[0] holds the first book. */
int reverse_in_groups(int *nxt, int head, int k) {
    nxt[0] = head;
    int group_prev = 0;
    while (1) {
        int probe = nxt[group_prev], count = 0;
        while (probe != 0 && count < k) { /* are there k books after group_prev? */
            probe = nxt[probe];
            count++;
        }
        if (count < k) break; /* fewer than k left: the last group stays */
        int first = nxt[group_prev]; /* old first of the group, its last after the turn */
        int prev = probe, cur = first; /* prev starts at the book after the group */
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[group_prev] = prev; /* the part before now leads into the turned group */
        group_prev = first;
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
        head = reverse_in_groups(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
