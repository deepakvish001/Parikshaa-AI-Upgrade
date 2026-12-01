#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the coach behind coach i (0 = none); slot n + 1 is spare and serves as a dummy in
   front of the head. Reverse positions l..r (1-based) by relinking and return the new head. */
int flip_stretch(int *nxt, int n, int head, int l, int r) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int before = dummy;
    for (int step = 0; step < l - 1; step++) before = nxt[before];
    int first = nxt[before];
    int prev = 0, cur = first;
    for (int step = 0; step < r - l + 1; step++) {
        int after = nxt[cur]; /* save the rest before this arrow is turned */
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[before] = prev;
    nxt[first] = cur;
    return nxt[dummy];
}

int main(void) {
    int n, q, head;
    if (scanf("%d %d %d", &n, &q, &head) != 3) return 0;
    int *nxt = calloc(n + 2, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    while (q--) {
        int l, r;
        scanf("%d %d", &l, &r);
        head = flip_stretch(nxt, n, head, l, r);
    }
    for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
    free(nxt);
    return 0;
}
