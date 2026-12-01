#include <stdio.h>
#include <stdlib.h>

/* Follows `steps` links from `start` and returns where it stops. */
int walk_from(const int *nxt, int start, int steps) {
    for (int i = 0; i < steps; i++) start = nxt[start];
    return start;
}

/* nxt[i] is the coach after coach i (0 = none); slot 0 is the dummy, nxt[0] is the front coach.
   Cut places l..r, turn the piece around, couple it after the p-th coach of the rake that is left. */
void shunt(int *nxt, int l, int r, int p) {
    int a = walk_from(nxt, 0, l - 1); /* the coach just before the piece (the dummy when l = 1) */
    int first = nxt[a], prev = 0, cur = first;
    for (int i = 0; i < r - l + 1; i++) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[a] = cur; /* close the gap: the rake that is left is a proper chain again */
    int b = walk_from(nxt, 0, p);
    nxt[first] = nxt[b];
    nxt[b] = prev;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, q, head;
        scanf("%d %d %d", &n, &q, &head);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        nxt[0] = head;
        while (q--) {
            int l, r, p;
            scanf("%d %d %d", &l, &r, &p);
            shunt(nxt, l, r, p);
        }
        for (int cur = nxt[0]; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
