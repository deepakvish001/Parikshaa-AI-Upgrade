#include <stdio.h>
#include <stdlib.h>

static int *U;

/* by urgency, highest first; inside one urgency by position */
static int by_urgency(const void *x, const void *y) {
    int a = *(const int *)x, b = *(const int *)y;
    if (U[a] != U[b]) return U[a] > U[b] ? -1 : 1;
    return a < b ? -1 : (a > b);
}

/* Jobs of the highest urgency left are printed next, in circle order, starting just after the
   last printed job. Lower jobs only rotate, so the circle order never changes. */
void print_turns(int n, int *u, int *turn) {
    U = u;
    int *order = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    qsort(order, n, sizeof(int), by_urgency);
    int t = 0, last = -1;
    for (int s = 0; s < n;) {
        int e = s;
        while (e < n && u[order[e]] == u[order[s]]) e++;
        int m = e - s, k = 0;
        while (k < m && order[s + k] <= last) k++;
        for (int r = 0; r < m; r++) {
            int j = order[s + (k + r) % m];
            turn[j] = ++t;
        }
        last = order[s + (k + m - 1) % m];
        s = e;
    }
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *u = malloc(n * sizeof(int)), *turn = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &u[i]);
    print_turns(n, u, turn);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", turn[i]);
    printf("\n");
    return 0;
}
