#include <stdio.h>
#include <stdlib.h>

/* tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
   Slot dummy = m + 1 is a spare node: a dummy in front of the head. */
int insert_sorted(const int *tm, int *nxt, int m, int head, int node) {
    int dummy = m + 1;
    nxt[dummy] = head;
    int prev = dummy;
    /* Move past every runner whose time is <= the new time: ties stay ahead of the newcomer. */
    while (nxt[prev] != 0 && tm[nxt[prev]] <= tm[node]) prev = nxt[prev];
    nxt[node] = nxt[prev]; /* the new node points to the first slower runner (or null) */
    nxt[prev] = node;
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, q;
        scanf("%d %d", &n, &q);
        int m = n + q;
        int *bib = calloc(m + 2, sizeof(int));
        int *tm = calloc(m + 2, sizeof(int));
        int *nxt = calloc(m + 2, sizeof(int));
        for (int i = 1; i <= n; i++) {
            scanf("%d %d", &bib[i], &tm[i]);
            nxt[i] = (i < n) ? i + 1 : 0;
        }
        int head = (n > 0) ? 1 : 0;
        for (int i = n + 1; i <= m; i++) {
            scanf("%d %d", &bib[i], &tm[i]);
            head = insert_sorted(tm, nxt, m, head, i);
        }
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", bib[cur]);
        free(bib);
        free(tm);
        free(nxt);
    }
    return 0;
}
