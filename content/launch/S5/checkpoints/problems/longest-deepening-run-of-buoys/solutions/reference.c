#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* depth[i] and nxt[i] describe buoy i (index 0 is unused). Return the length. */
int deepest_run(int head, const int* depth, const int* nxt) {
    int best = 0, run = 0, before = 0;
    for (int at = head; at != 0; at = nxt[at]) {
        run = (run > 0 && depth[at] > before) ? run + 1 : 1;
        if (run > best) best = run;
        before = depth[at];
    }
    return best;
}

int main(void) {
    int n, head;
    if (scanf("%d %d", &n, &head) != 2) return 0;
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &depth[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    printf("%d\n", deepest_run(head, depth, nxt));
    free(depth);
    free(nxt);
    return 0;
}
