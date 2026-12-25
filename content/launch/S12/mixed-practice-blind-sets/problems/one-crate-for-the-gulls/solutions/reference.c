#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of runs whose total mod m equals the remainder of one of their crates. */
long long fair_lots(int m, const int* a, int n) {
    long long seen[30] = {0};
    long long saved[30][30] = {{0}};
    seen[0] = 1;
    int here = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int v = a[i] % m;
        memcpy(saved[v], seen, sizeof(seen));
        here = (here + v) % m;
        for (int u = 0; u < m; u++) total += saved[u][(here - u + m) % m];
        seen[here]++;
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", fair_lots(m, a, n));
    free(a);
    return 0;
}
