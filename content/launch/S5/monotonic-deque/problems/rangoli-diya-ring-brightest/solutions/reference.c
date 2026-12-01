#include <stdio.h>
#include <stdlib.h>

/* best[s] = the brightest diya in the arc s, s + 1, ..., s + k - 1, going round the circle.
   Walk the circle "twice": virtual index i stands for diya i % n. The deque is an int array with head
   and tail, holding virtual indices whose brightness falls from front to back. */
void arc_max(const int *b, int n, int k, int *best) {
    int *dq = (int *)malloc(sizeof(int) * (n + k));
    int head = 0, tail = 0;
    for (int i = 0; i < n + k - 1; i++) {
        while (tail > head && b[dq[tail - 1] % n] <= b[i % n]) tail--;
        dq[tail++] = i;
        if (dq[head] <= i - k) head++; /* that diya is no longer in the arc */
        if (i >= k - 1) best[i - k + 1] = b[dq[head] % n];
    }
    free(dq);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *b = (int *)malloc(sizeof(int) * n);
    int *best = (int *)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    arc_max(b, n, k, best);
    for (int s = 0; s < n; s++) printf(s ? " %d" : "%d", best[s]);
    printf("\n");
    free(b);
    free(best);
    return 0;
}
