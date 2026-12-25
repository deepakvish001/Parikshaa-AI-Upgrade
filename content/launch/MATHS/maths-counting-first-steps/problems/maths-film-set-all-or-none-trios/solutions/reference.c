#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pairs holds a b for each of the m pairs. Returns the number of balanced trios. */
long long same_trios(int n, int m, const int* pairs) {
    int* degree = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < 2 * m; i++) degree[pairs[i]]++;
    long long corners = 0;
    for (int v = 1; v <= n; v++) corners += (long long)degree[v] * (n - 1 - degree[v]);
    free(degree);
    return (long long)n * (n - 1) * (n - 2) / 6 - corners / 2;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* pairs = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &pairs[i]);
    printf("%lld\n", same_trios(n, m, pairs));
    free(pairs);
    return 0;
}
