#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest changes. */
int fewest_changes(int n, const int* a, int m) {
    int* d = (int*)calloc(2 * m + 2, sizeof(int));
    for (int i = 0; i < n / 2; i++) {
        int x = a[i], y = a[n - 1 - i];
        if (x > y) {
            int t = x;
            x = y;
            y = t;
        }
        d[2] += 2;
        d[x + 1] -= 1;
        d[x + y] -= 1;
        d[x + y + 1] += 1;
        d[y + m + 1] += 1;
    }
    int best = n, cost = 0;
    for (int t = 2; t <= 2 * m; t++) {
        cost += d[t];
        if (cost < best) best = cost;
    }
    free(d);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", fewest_changes(n, a, m));
    free(a);
    return 0;
}
