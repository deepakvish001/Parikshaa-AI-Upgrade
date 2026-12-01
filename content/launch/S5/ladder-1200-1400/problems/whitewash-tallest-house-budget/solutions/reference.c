#include <stdio.h>
#include <stdlib.h>

/* Two pointers: for each right end r, move the left end l up while the run l..r costs too much.
   The cost is (tallest house in l..r) * (r - l + 1). dq[head..tail) holds indexes with falling
   heights, so the tallest house of the current run is always h[dq[head]].
   Writes the best length and the 1-based start (0 0 if no house fits the budget). */
void longest_run(const long long *h, int n, long long budget, int *best_len, int *best_start) {
    int *dq = malloc(sizeof(int) * (n > 0 ? n : 1));
    int head = 0, tail = 0, l = 0;
    *best_len = 0;
    *best_start = 0;
    for (int r = 0; r < n; r++) {
        while (tail > head && h[dq[tail - 1]] <= h[r]) tail--;
        dq[tail++] = r;
        while (l <= r && h[dq[head]] * (long long)(r - l + 1) > budget) {
            if (dq[head] == l) head++;
            l++;
        }
        if (r - l + 1 > *best_len) {
            *best_len = r - l + 1;
            *best_start = l + 1;
        }
    }
    free(dq);
}

int main(void) {
    int n;
    long long budget;
    if (scanf("%d %lld", &n, &budget) != 2) return 0;
    long long *h = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    int len, start;
    longest_run(h, n, budget, &len, &start);
    printf("%d %d\n", len, start);
    free(h);
    return 0;
}
