#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the desk that desk i sends you to; 0 means desk i stamps the form. Desks are 1..n. */
int first_repeat(const int *nxt, int n, int s) {
    char *seen = calloc(n + 1, 1); /* a fresh array for every visit */
    int cur = s, ans = -1;
    while (cur != 0) {
        if (seen[cur]) {
            ans = cur;
            break;
        }
        seen[cur] = 1;
        cur = nxt[cur];
    }
    free(seen);
    return ans;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, s;
        scanf("%d %d", &n, &s);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        printf("%d\n", first_repeat(nxt, n, s));
        free(nxt);
    }
    return 0;
}
