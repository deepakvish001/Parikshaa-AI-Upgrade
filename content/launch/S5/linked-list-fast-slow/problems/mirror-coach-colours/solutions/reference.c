#include <stdio.h>
#include <stdlib.h>

/* Reverse the chain that starts at start (it ends at 0). Return the new first coach. */
int reverse_chain(int *nxt, int start) {
    int prev = 0, cur = start;
    while (cur != 0) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    return prev;
}

int is_mirror(const int *val, int *nxt, int head) {
    /* 1. Find the end of the first half: slow stops on the first middle coach. */
    int slow = head, fast = head;
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    /* 2. Reverse the second half. 3. Compare. 4. Put the train back. */
    int second = reverse_chain(nxt, nxt[slow]);
    int p = head, q = second, ok = 1;
    while (q != 0) {
        if (val[p] != val[q]) { ok = 0; break; }
        p = nxt[p];
        q = nxt[q];
    }
    nxt[slow] = reverse_chain(nxt, second);
    return ok;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *val = malloc(sizeof(int) * (n + 1));
        int *nxt = malloc(sizeof(int) * (n + 1));
        val[0] = 0;
        nxt[0] = 0;
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf(is_mirror(val, nxt, head) ? "YES\n" : "NO\n");
        /* Walk the train again from the engine: it must be exactly as it was. */
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(cur == head ? "%d" : " %d", val[cur]);
        printf("\n");
        free(val);
        free(nxt);
    }
    return 0;
}
