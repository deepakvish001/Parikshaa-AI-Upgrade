#include <stdio.h>
#include <stdlib.h>

/* run[i] is the runs of card i, nxt[i] the card after it (0 = none).
   Write the positions (1 = the head) of every card with exactly x runs into found; return how many. */
int find_all(const int *run, const int *nxt, int head, int x, int *found) {
    int count = 0, pos = 0;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        pos++;
        if (run[cur] == x) found[count++] = pos;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head, x;
        scanf("%d %d %d", &n, &head, &x);
        int *run = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        int *found = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &run[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        int k = find_all(run, nxt, head, x, found);
        printf("%d", k);
        for (int i = 0; i < k; i++) printf(" %d", found[i]);
        printf("\n");
        free(run);
        free(nxt);
        free(found);
    }
    return 0;
}
