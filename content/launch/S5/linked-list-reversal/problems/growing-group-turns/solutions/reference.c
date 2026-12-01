#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the cadet behind cadet i (0 = none); slot n + 1 is spare and serves as a dummy in front of
   the head. Groups from the front have sizes 1, 2, 3, ...; every full group is reversed; a short last
   group is reversed only if it has an even number of cadets. Returns the new head. */
int turn_groups(int *nxt, int n, int head) {
    int dummy = n + 1;
    nxt[dummy] = head;
    int before = dummy, size = 1;
    while (nxt[before] != 0) {
        int cnt = 0, p = nxt[before];
        while (p != 0 && cnt < size) {
            cnt++;
            p = nxt[p];
        }
        if (cnt < size && cnt % 2 == 1) break;
        int first = nxt[before], prev = 0, cur = first;
        for (int step = 0; step < cnt; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[before] = prev;
        nxt[first] = cur;
        before = first;
        size++;
    }
    return nxt[dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *nxt = calloc(n + 2, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = turn_groups(nxt, n, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
