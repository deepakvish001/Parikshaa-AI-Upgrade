#include <stdio.h>
#include <stdlib.h>

/* Follow the arrows from start and write the values into seen. Card 0 means "no next card" (null).
   Returns how many cards were read. */
int walk_chain(int start, const int *val, const int *nxt, int *seen) {
    int k = 0;
    int cur = start;
    while (cur != 0) {
        /* cur is a real card here, so reading val[cur] and nxt[cur] is safe. */
        seen[k++] = val[cur];
        cur = nxt[cur];
    }
    return k;
}

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    /* Index 0 is the null card: it is never read, it only keeps the cards at 1..n. */
    int *val = calloc(n + 1, sizeof(int));
    int *nxt = calloc(n + 1, sizeof(int));
    int *seen = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    int k = walk_chain(s, val, nxt, seen);
    for (int i = 0; i < k; i++) printf(i > 0 ? " %d" : "%d", seen[i]);
    printf("\n");
    free(val);
    free(nxt);
    free(seen);
    return 0;
}
