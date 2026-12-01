#include <stdio.h>
#include <stdlib.h>

/* Turns every arrow of the chain from head around and returns the new head (0 = empty chain). */
int reverse_chain(int *nxt, int head) {
    int prev = 0, cur = head;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

/* nxt[i] is the runner after runner i (0 = none). Relinks the list into L1, Ln, L2, Ln-1, ... */
void reorder_line(int *nxt, int head) {
    int slow = head, fast = head;
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) { /* slow: last runner of the first half */
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int second = nxt[slow];
    nxt[slow] = 0;
    second = reverse_chain(nxt, second);
    int first = head;
    while (second != 0) { /* weave one from each half */
        int a_next = nxt[first], b_next = nxt[second];
        nxt[first] = second;
        nxt[second] = a_next;
        first = a_next;
        second = b_next;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        reorder_line(nxt, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(nxt);
    }
    return 0;
}
