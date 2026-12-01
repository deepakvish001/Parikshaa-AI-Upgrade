#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the guard after guard i on the roster (0 = none); guards are 1..n.
   Moves the last guard to the top k times, in O(n) for any k, and returns the new first guard. */
int rotate_right(int *nxt, int head, long long k) {
    long long n = 1;
    int tail = head;
    while (nxt[tail] != 0) {
        tail = nxt[tail];
        n++;
    }
    /* k full turns change nothing, so only k % n moves matter. */
    long long r = k % n;
    if (r == 0) return head;
    int new_tail = head;
    for (long long i = 0; i < n - r - 1; i++) new_tail = nxt[new_tail];
    int new_head = nxt[new_tail];
    nxt[new_tail] = 0;
    nxt[tail] = head;
    return new_head;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, head;
        long long k;
        scanf("%d %d %lld", &n, &head, &k);
        int *badge = calloc(n + 1, sizeof(int));
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &badge[i]);
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        head = rotate_right(nxt, head, k);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", badge[cur]);
        free(badge);
        free(nxt);
    }
    return 0;
}
