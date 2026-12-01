#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Reverse the k cards that begin at start. The old start, now last of the run, is joined to the card
   that followed the run, so the chain stays whole. Returns the new first card of the run. */
int reverse_run(int *nxt, int start, int k) {
    int prev = 0, cur = start;
    for (int step = 0; step < k; step++) {
        int after = nxt[cur];
        nxt[cur] = prev;
        prev = cur;
        cur = after;
    }
    nxt[start] = cur;
    return prev;
}

/* First offset t whose letter differs from the letter at offset length - 1 - t, or -1.
   The back half is reversed to walk it forwards, and reversed again before returning. */
int first_mismatch(int *nxt, const char *ch, int start, int length) {
    int half = length / 2;
    if (half == 0) return -1;
    int pre = start;
    for (int step = 0; step < length - half - 1; step++) pre = nxt[pre];
    int back = reverse_run(nxt, nxt[pre], half);
    int res = -1, p = start, q = back;
    for (int t = 0; t < half; t++) {
        if (ch[p] != ch[q]) {
            res = t;
            break;
        }
        p = nxt[p];
        q = nxt[q];
    }
    reverse_run(nxt, back, half);
    return res;
}

int can_fix_with_one(int *nxt, const char *ch, int n, int head) {
    int t = first_mismatch(nxt, ch, head, n);
    if (t == -1) return 1;
    int node_t = head;
    for (int step = 0; step < t; step++) node_t = nxt[node_t];
    int m = n - 2 * t - 1;
    int ok_left = first_mismatch(nxt, ch, nxt[node_t], m) == -1;
    int ok_right = first_mismatch(nxt, ch, node_t, m) == -1;
    return ok_left || ok_right;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *s = malloc(100005);
    char *ch = malloc(100006);
    while (t--) {
        int n, head;
        scanf("%d %d %s", &n, &head, s);
        ch[0] = ' ';
        memcpy(ch + 1, s, n + 1);
        int *nxt = calloc(n + 1, sizeof(int));
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        puts(can_fix_with_one(nxt, ch, n, head) ? "YES" : "NO");
        free(nxt);
    }
    free(s);
    free(ch);
    return 0;
}
