#include <stdio.h>
#include <stdlib.h>

/* Merges two sorted chains a and b (0 = empty); slot 0 is the dummy. Ties: the slip from a goes first. */
int merge_chains(const int *val, int *nxt, int a, int b) {
    int tail = 0;
    while (a != 0 && b != 0) {
        if (val[b] < val[a]) { nxt[tail] = b; tail = b; b = nxt[b]; }
        else { nxt[tail] = a; tail = a; a = nxt[a]; }
    }
    nxt[tail] = a != 0 ? a : b;
    return nxt[0];
}

/* Sorts the chain from head by val, stable, by relinking (recursion depth about log2 n). */
int sort_list(const int *val, int *nxt, int head) {
    if (head == 0 || nxt[head] == 0) return head;
    int slow = head, fast = nxt[head];
    while (fast != 0 && nxt[fast] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
    }
    int right = nxt[slow];
    nxt[slow] = 0;
    int left = sort_list(val, nxt, head);
    right = sort_list(val, nxt, right);
    return merge_chains(val, nxt, left, right);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        int *val = calloc(n + 1, sizeof(int)), *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) {
            scanf("%d", &val[i]);
            nxt[i] = i < n ? i + 1 : 0;
        }
        int head = sort_list(val, nxt, 1);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(val);
        free(nxt);
    }
    return 0;
}
