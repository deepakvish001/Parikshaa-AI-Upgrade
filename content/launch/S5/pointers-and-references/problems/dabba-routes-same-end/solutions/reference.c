#include <stdio.h>
#include <stdlib.h>

/* Walk to the last station of the route: the one whose arrow is 0 (null). start is never 0. */
int last_node(int start, const int *nxt) {
    int cur = start;
    while (nxt[cur] != 0) cur = nxt[cur];
    return cur;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *val = malloc(sizeof(int) * 50005);
    int *nxt = malloc(sizeof(int) * 50005);
    while (t--) {
        int n, x, y;
        scanf("%d %d %d", &n, &x, &y);
        /* val[i] is the area code of station i; equal codes do NOT mean the same station. */
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        nxt[0] = 0;
        /* Same node? Compare the station numbers, never val[] of the two last stations. */
        printf(last_node(x, nxt) == last_node(y, nxt) ? "YES\n" : "NO\n");
    }
    free(val);
    free(nxt);
    return 0;
}
