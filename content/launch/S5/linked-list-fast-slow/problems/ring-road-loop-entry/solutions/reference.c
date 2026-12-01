#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the stop after stop i; 0 means the route ends at the depot. */
int loop_entry(const int *nxt, int s) {
    int slow = s, fast = s;
    /* Phase 1: slow moves 1 stop, fast moves 2 stops, until they meet or fast falls off the end. */
    while (1) {
        if (nxt[fast] == 0 || nxt[nxt[fast]] == 0) return -1;
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
        if (slow == fast) break;
    }
    /* Phase 2: slow goes back to the start; both move 1 stop. They meet at the loop entry. */
    slow = s;
    while (slow != fast) {
        slow = nxt[slow];
        fast = nxt[fast];
    }
    return slow;
}

/* Walk round the loop once: the stop whose arrow points back to entry closes the ring. */
int loop_closer(const int *nxt, int entry) {
    int cur = entry;
    while (nxt[cur] != entry) cur = nxt[cur];
    return cur;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, s;
        scanf("%d %d", &n, &s);
        int *nxt = malloc(sizeof(int) * (n + 1));
        nxt[0] = 0;
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        int entry = loop_entry(nxt, s);
        if (entry == -1) printf("-1\n");
        else printf("%d %d\n", entry, loop_closer(nxt, entry));
        free(nxt);
    }
    return 0;
}
