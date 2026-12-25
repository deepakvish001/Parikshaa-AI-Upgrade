#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* prv[i] and nxt[i] are the links of node i, 0 means none. Return the new front. */
int reverse_list(int head, int* prv, int* nxt) {
    int new_head = 0;
    int cur = head;
    while (cur != 0) {
        int t = prv[cur];
        prv[cur] = nxt[cur];
        nxt[cur] = t;
        new_head = cur;
        cur = prv[cur];
    }
    return new_head;
}

static void walk(int at, const int* links, const int* roll, int n) {
    for (int seen = 0; at != 0 && seen < n; seen++) {
        printf(seen ? " %d" : "%d", roll[at]);
        at = links[at];
    }
    printf("\n");
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* roll = (int*)calloc(n + 1, sizeof(int));
    int* prv = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &roll[i]) != 1) return 0;
        prv[i] = i - 1;
        nxt[i] = i < n ? i + 1 : 0;
    }
    int head = reverse_list(1, prv, nxt);
    walk(head, nxt, roll, n);
    walk(1, prv, roll, n);
    free(roll);
    free(prv);
    free(nxt);
    return 0;
}
