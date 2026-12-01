#include <stdio.h>
#include <stdlib.h>

/* tok[i] is the token on slip i, nxt[i] the slip after it (0 = none).
   The tokens never go down along the chain, so equal tokens sit next to each other.
   Keep the first slip of every token; return how many slips were unlinked. */
int remove_duplicates(const int *tok, int *nxt, int head) {
    int removed = 0;
    int cur = head;
    while (nxt[cur] != 0) {
        int after = nxt[cur];
        if (tok[after] == tok[cur]) {
            nxt[cur] = nxt[after];
            removed++;
        } else {
            cur = after;
        }
    }
    return removed;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *tok = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &tok[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        int removed = remove_duplicates(tok, nxt, head);
        printf("%d\n", removed);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", tok[cur]);
        free(tok);
        free(nxt);
    }
    return 0;
}
