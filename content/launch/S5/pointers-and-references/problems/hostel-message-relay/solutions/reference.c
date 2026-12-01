#include <stdio.h>
#include <stdlib.h>

/* The start is person 1. Make at most k - 1 moves, but stop as soon as cur is 0 (null).
   Returns the room number of the k-th person, or -1 if the message stops before that. */
int kth_value(int start, int k, const int *val, const int *nxt) {
    int cur = start;
    int steps = 0;
    while (steps < k - 1 && cur != 0) {
        cur = nxt[cur];
        steps++;
    }
    return cur == 0 ? -1 : val[cur];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* Index 0 is the null student; real students are 1..n. */
    int *val = calloc(n + 1, sizeof(int));
    int *nxt = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    while (q--) {
        int s, k;
        scanf("%d %d", &s, &k);
        int ans = kth_value(s, k, val, nxt);
        if (ans == -1) printf("none\n");
        else printf("%d\n", ans);
    }
    free(val);
    free(nxt);
    return 0;
}
