#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the person behind person i (0 = none); people are 1..n.
   Returns the k-th person from the back, or 0 if the line has fewer than k people. */
int kth_from_end(const int *nxt, int head, int k) {
    int lead = head;
    /* Open a gap of k: move lead k people back. If lead runs out first, the line is too short. */
    for (int i = 0; i < k; i++) {
        if (lead == 0) return 0;
        lead = nxt[lead];
    }
    /* Move both at the same speed; the gap of k never changes. */
    int trail = head;
    while (lead != 0) {
        trail = nxt[trail];
        lead = nxt[lead];
    }
    return trail;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head, k;
        scanf("%d %d %d", &n, &head, &k);
        int *val = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        int who = kth_from_end(nxt, head, k);
        if (who != 0) printf("%d\n", val[who]);
        else printf("none\n");
        free(val);
        free(nxt);
    }
    return 0;
}
