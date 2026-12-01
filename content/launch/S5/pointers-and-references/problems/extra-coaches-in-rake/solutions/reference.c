#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the coach coupled behind coach i; 0 means "nothing behind". */
int insert_after(int *nxt, int head, int x, int c) {
    if (x == 0) {
        /* Front: first hook c to the old first coach, only then move head. */
        nxt[c] = head;
        head = c;
    } else {
        /* After coach x: c first takes over what was behind x, then x points to c. */
        nxt[c] = nxt[x];
        nxt[x] = c;
    }
    return head;
}

int main(void) {
    int n, q, head;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    scanf("%d", &head);
    int *nxt = calloc(n + q + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int k = 1; k <= q; k++) {
        int x;
        scanf("%d", &x);
        head = insert_after(nxt, head, x, n + k);
    }
    int first = 1;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        printf(first ? "%d" : " %d", cur);
        first = 0;
    }
    printf("\n");
    free(nxt);
    return 0;
}
