#include <stdio.h>
#include <stdlib.h>

/* marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
   Two spare slots are dummy fronts: n + 1 for the "below x" pile, n + 2 for the rest. */
int partition_copies(const int *marks, int *nxt, int n, int head, int x) {
    int low_dummy = n + 1, high_dummy = n + 2;
    int low_tail = low_dummy, high_tail = high_dummy;
    nxt[low_dummy] = 0;
    nxt[high_dummy] = 0;
    int cur = head;
    while (cur != 0) {
        if (marks[cur] < x) {
            nxt[low_tail] = cur;
            low_tail = cur;
        } else {
            nxt[high_tail] = cur;
            high_tail = cur;
        }
        cur = nxt[cur];
    }
    /* Cut the second pile, or its last copy would still point into the old order. */
    nxt[high_tail] = 0;
    nxt[low_tail] = nxt[high_dummy];
    return nxt[low_dummy];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head, x;
        scanf("%d %d %d", &n, &head, &x);
        int *marks = calloc(n + 3, sizeof(int));
        int *nxt = calloc(n + 3, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &marks[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = partition_copies(marks, nxt, n, head, x);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", cur);
        free(marks);
        free(nxt);
    }
    return 0;
}
