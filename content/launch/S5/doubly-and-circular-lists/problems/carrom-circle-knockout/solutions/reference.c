#include <stdio.h>
#include <stdlib.h>

/* Players 1..n sit in a circle: a circular doubly linked list in two arrays.
   score[p] is player p's score. Writes into gone[p] the round in which p left (0 = never). */
void knockout_rounds(int n, const int *score, int *gone) {
    int *nxt = malloc(sizeof(int) * (n + 1)), *prv = malloc(sizeof(int) * (n + 1));
    int *seen = calloc(n + 1, sizeof(int));
    int *cand = malloc(sizeof(int) * (2 * n + 2)), *losers = malloc(sizeof(int) * (n + 1));
    for (int p = 1; p <= n; p++) {
        nxt[p] = p % n + 1;
        prv[p] = (p - 2 + n) % n + 1;
        gone[p] = 0;
    }
    int alive = n, cand_len = 0, rnd = 0;
    for (int p = 1; p <= n; p++) cand[cand_len++] = p;
    while (alive >= 3 && cand_len > 0) {
        rnd++;
        int lose = 0;
        for (int i = 0; i < cand_len; i++) {
            int p = cand[i];
            if (gone[p] || seen[p] == rnd) continue;
            seen[p] = rnd;
            if (score[p] < score[prv[p]] && score[p] < score[nxt[p]]) losers[lose++] = p;
        }
        /* Two neighbours can never both lose, so unlinking one by one is safe. */
        cand_len = 0;
        for (int i = 0; i < lose; i++) {
            int p = losers[i];
            gone[p] = rnd;
            int left = prv[p], right = nxt[p];
            nxt[left] = right;
            prv[right] = left;
            alive--;
            cand[cand_len++] = left;
            cand[cand_len++] = right;
        }
    }
    free(nxt); free(prv); free(seen); free(cand); free(losers);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        int *score = malloc(sizeof(int) * (n + 1)), *gone = malloc(sizeof(int) * (n + 1));
        for (int i = 1; i <= n; i++) scanf("%d", &score[i]);
        knockout_rounds(n, score, gone);
        for (int i = 1; i <= n; i++) printf(i > 1 ? " %d" : "%d", gone[i]);
        printf("\n");
        free(score);
        free(gone);
    }
    return 0;
}
