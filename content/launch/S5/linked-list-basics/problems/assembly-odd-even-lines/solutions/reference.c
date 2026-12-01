#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the student behind student i (0 = none); students are 1..n.
   Two spare slots are dummy fronts: n + 1 for the odd line, n + 2 for the even line. */
int regroup(int *nxt, int n, int head) {
    int odd_dummy = n + 1, even_dummy = n + 2;
    int odd_tail = odd_dummy, even_tail = even_dummy;
    int cur = head, pos = 1;
    nxt[odd_dummy] = 0;
    nxt[even_dummy] = 0;
    while (cur != 0) {
        if (pos % 2 == 1) {
            nxt[odd_tail] = cur;
            odd_tail = cur;
        } else {
            nxt[even_tail] = cur;
            even_tail = cur;
        }
        cur = nxt[cur];
        pos++;
    }
    /* Cut the even line, or its last student would still point into the old line. */
    nxt[even_tail] = 0;
    nxt[odd_tail] = nxt[even_dummy];
    return nxt[odd_dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        scanf("%d %d", &n, &head);
        int *val = calloc(n + 3, sizeof(int));
        int *nxt = calloc(n + 3, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = regroup(nxt, n, head);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
        free(val);
        free(nxt);
    }
    return 0;
}
