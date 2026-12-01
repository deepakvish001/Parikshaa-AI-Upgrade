#include <stdio.h>
#include <stdlib.h>

/* col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
   Index dummy = n + 1 is a spare slot: a dummy bulb in front of the first one. */
int remove_all(const int *col, int *nxt, int n, int head, int v) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int prev = dummy;
    while (nxt[prev] != 0) {
        int cur = nxt[prev];
        if (col[cur] == v) nxt[prev] = nxt[cur];
        else prev = cur;
    }
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head, v;
        scanf("%d %d %d", &n, &head, &v);
        int *col = calloc(n + 2, sizeof(int));
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &col[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = remove_all(col, nxt, n, head, v);
        if (head == 0) {
            printf("EMPTY\n");
        } else {
            for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        }
        free(col);
        free(nxt);
    }
    return 0;
}
