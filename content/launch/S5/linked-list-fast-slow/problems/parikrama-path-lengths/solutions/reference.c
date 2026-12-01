#include <stdio.h>
#include <stdlib.h>

/* nxt[i] is the board after board i; 0 means the trail ends at an exit.
   Writes mu (boards before the loop) and lam (boards on the loop, 0 if there is no loop). */
void tail_and_loop(const int *nxt, int s, int *mu_out, int *lam_out) {
    int slow = s, fast = s, met = 0;
    /* Floyd: slow moves 1 board, fast moves 2 boards. */
    while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
        slow = nxt[slow];
        fast = nxt[nxt[fast]];
        if (slow == fast) { met = 1; break; }
    }
    if (!met) {
        /* No loop: every board on the trail is part of the approach. */
        int length = 0, cur = s;
        while (cur != 0) { length++; cur = nxt[cur]; }
        *mu_out = length;
        *lam_out = 0;
        return;
    }
    /* Loop length: walk once round the loop from the meeting board. */
    int lam = 1, cur = nxt[slow];
    while (cur != slow) { cur = nxt[cur]; lam++; }
    /* Tail length: start one pointer lam boards ahead; when the gap is a whole loop they meet at the entry. */
    int ahead = s;
    for (int i = 0; i < lam; i++) ahead = nxt[ahead];
    int behind = s, mu = 0;
    while (behind != ahead) { behind = nxt[behind]; ahead = nxt[ahead]; mu++; }
    *mu_out = mu;
    *lam_out = lam;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, s;
        scanf("%d %d", &n, &s);
        int *nxt = malloc(sizeof(int) * (n + 1));
        nxt[0] = 0;
        for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
        int mu, lam;
        tail_and_loop(nxt, s, &mu, &lam);
        printf("%d %d\n", mu, lam);
        free(nxt);
    }
    return 0;
}
