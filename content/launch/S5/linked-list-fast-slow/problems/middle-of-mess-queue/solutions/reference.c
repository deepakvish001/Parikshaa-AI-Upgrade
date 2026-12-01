#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the student behind student i (0 = none); students are 1..n.
   slow moves one student per round, fast moves two. */
int middle_node(const int *nxt, int head) {
    int slow = head, fast = head;
    /* Both checks are needed before the jump of two: fast must exist, and so must the one behind it. */
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    return slow;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *val = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf("%d\n", val[middle_node(nxt, head)]);
        free(val);
        free(nxt);
    }
    return 0;
}
