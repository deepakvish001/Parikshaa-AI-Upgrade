#include <stdio.h>
#include <stdlib.h>

/* tm[i] is the time of packet i, nxt[i] the next packet on its route (0 = none); packets are 1..n.
   Index dummy = n + 1 is a spare slot: a dummy packet in front of the merged route. */
int merge_routes(const int *tm, int *nxt, int n, int a, int b) {
    int dummy = n + 1;
    int tail = dummy;
    while (a != 0 && b != 0) {
        if (tm[a] <= tm[b]) {
            nxt[tail] = a;
            tail = a;
            a = nxt[a];
        } else {
            nxt[tail] = b;
            tail = b;
            b = nxt[b];
        }
    }
    nxt[tail] = a != 0 ? a : b;
    return nxt[dummy];
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    int *tm = calloc(n + 2, sizeof(int));
    int *nxt = calloc(n + 2, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &tm[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int head = merge_routes(tm, nxt, n, a, b);
    for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
    free(tm);
    free(nxt);
    return 0;
}
