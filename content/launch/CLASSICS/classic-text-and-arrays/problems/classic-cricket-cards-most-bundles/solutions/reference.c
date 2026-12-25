#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest number of bundles. */
int most_bundles(const int* runs, int n) {
    int* low = (int*)malloc((n + 1) * sizeof(int));
    low[n] = 1000000000;
    for (int i = n - 1; i >= 0; i--) low[i] = runs[i] < low[i + 1] ? runs[i] : low[i + 1];
    int high = 0, total = 0;
    for (int i = 0; i < n; i++) {
        if (runs[i] > high) high = runs[i];
        if (high <= low[i + 1]) total++;
    }
    free(low);
    return total;
}

static int runs[100005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &runs[i]);
    printf("%d\n", most_bundles(runs, n));
    return 0;
}
