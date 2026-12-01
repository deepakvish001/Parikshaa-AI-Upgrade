#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
   Slot n + 1 is a dummy coach in front of the first one, so removing the first coach needs no special case. */
int delete_middle(int *nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int slow = dummy, fast = head;
    /* slow starts one place behind fast's start, so it stops just BEFORE the first middle. */
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int mid = nxt[slow];
    nxt[slow] = nxt[mid];
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *val = calloc(n + 2, sizeof(int));
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = delete_middle(nxt, n, head);
        if (head == 0) printf("empty\n");
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
        free(val);
        free(nxt);
    }
    return 0;
}
