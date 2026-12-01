#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
   and return the new first stop. */
int reverse_route(int *nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur]; /* save the rest of the route before this arrow is turned */
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *v = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &v[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = reverse_route(nxt, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", v[cur]);
        free(v);
        free(nxt);
    }
    return 0;
}
