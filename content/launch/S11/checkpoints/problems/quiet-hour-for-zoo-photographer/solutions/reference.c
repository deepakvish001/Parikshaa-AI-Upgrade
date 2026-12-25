#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* x, const void* y) { return ((const int*)x)[0] - ((const int*)y)[0]; }
/* animal i sleeps from a[i] to b[i]. Return the longest run of minutes with nobody asleep. */
int longest_awake(int T, int n, const int* a, const int* b) {
    int (*pieces)[2] = malloc(2 * n * sizeof(*pieces));
    int m = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < b[i]) {
            pieces[m][0] = a[i];
            pieces[m++][1] = b[i];
        } else {
            pieces[m][0] = a[i];
            pieces[m++][1] = T;
            if (b[i] > 0) {
                pieces[m][0] = 0;
                pieces[m++][1] = b[i];
            }
        }
    }
    qsort(pieces, m, sizeof(*pieces), by_start);
    int best = 0, reach = pieces[0][1];
    for (int i = 1; i < m; i++) {
        if (pieces[i][0] - reach > best) best = pieces[i][0] - reach;
        if (pieces[i][1] > reach) reach = pieces[i][1];
    }
    int around = pieces[0][0] + (T - reach);
    free(pieces);
    return around > best ? around : best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", longest_awake(T, n, a, b));
    free(a); free(b);
    return 0;
}
