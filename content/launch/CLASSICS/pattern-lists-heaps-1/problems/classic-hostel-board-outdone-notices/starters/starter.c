#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] is the node after node i, 0 means none. Return the first node that stays. */
int drop_outdone(int head, int* nxt, const int* val) {
    /* TODO: your code here */
    return head;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &val[i]) != 1) return 0;
        nxt[i] = i < n ? i + 1 : 0;
    }
    int at = drop_outdone(1, nxt, val);
    for (int seen = 0; at != 0 && seen < n; seen++) {
        printf(seen ? " %d" : "%d", val[at]);
        at = nxt[at];
    }
    printf("\n");
    free(val);
    free(nxt);
    return 0;
}
