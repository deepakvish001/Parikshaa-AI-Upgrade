#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the stop after stop i (0 = the depot, where the route ends); stops are 1..n.
   Floyd: slow moves one stop per round, fast moves two. If the route ends, fast reaches
   the depot first. If it loops, fast laps slow inside the loop and they meet. */
int has_loop(const int *nxt, int head) {
    int slow = head, fast = head;
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
        if (slow == fast) return 1;
    }
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf(has_loop(nxt, head) ? "YES\n" : "NO\n");
        free(nxt);
    }
    return 0;
}
