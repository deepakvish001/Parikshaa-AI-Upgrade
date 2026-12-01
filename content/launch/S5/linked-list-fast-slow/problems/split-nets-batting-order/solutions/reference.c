#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the player after player i (0 = none); players are 1..n.
   Cuts the order after the first half (which gets the extra player when n is odd)
   and returns the first player of the second half (0 if it is empty). */
int split_halves(int *nxt, int head) {
    int slow = head, fast = head;
    /* First-middle loop: slow stops on the LAST player of the first half. */
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int second = nxt[slow];
    nxt[slow] = 0;
    return second;
}

void print_half(const int *val, const int *nxt, int cur) {
    if (cur == 0) {
        printf("empty\n");
        return;
    }
    for (; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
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
        int second = split_halves(nxt, head);
        print_half(val, nxt, head);
        print_half(val, nxt, second);
        free(val);
        free(nxt);
    }
    return 0;
}
