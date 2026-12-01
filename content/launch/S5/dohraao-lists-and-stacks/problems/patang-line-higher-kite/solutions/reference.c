#include <stdio.h>
#include <stdlib.h>

/* nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
   Fills gap[1..n]: links from kite k to the first strictly higher kite after it, or 0. */
void higher_kite_gaps(int head, const int *nxt, const int *h, int n, int *gap) {
    int *kites = malloc(sizeof(int) * n), *stk = malloc(sizeof(int) * n);
    int len = 0, top = 0;
    for (int k = head; k != 0; k = nxt[k]) kites[len++] = k;
    for (int k = 1; k <= n; k++) gap[k] = 0;
    for (int pos = 0; pos < n; pos++) {
        int cur = h[kites[pos]];
        while (top > 0 && h[kites[stk[top - 1]]] < cur) {
            int low = stk[--top];
            gap[kites[low]] = pos - low;
        }
        stk[top++] = pos;
    }
    free(kites);
    free(stk);
}

int main(void) {
    int n, head;
    if (scanf("%d %d", &n, &head) != 2) return 0;
    int *nxt = malloc(sizeof(int) * (n + 1)), *h = malloc(sizeof(int) * (n + 1)), *gap = malloc(sizeof(int) * (n + 1));
    for (int k = 1; k <= n; k++) scanf("%d", &nxt[k]);
    for (int k = 1; k <= n; k++) scanf("%d", &h[k]);
    higher_kite_gaps(head, nxt, h, n, gap);
    for (int k = 1; k <= n; k++) printf(k > 1 ? " %d" : "%d", gap[k]);
    printf("\n");
    free(nxt);
    free(h);
    free(gap);
    return 0;
}
