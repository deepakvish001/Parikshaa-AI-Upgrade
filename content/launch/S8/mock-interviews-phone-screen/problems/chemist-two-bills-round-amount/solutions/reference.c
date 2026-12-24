#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bill is in the order made. Count close pairs (gap at most d) with a sum divisible by m. */
long long count_pairs(int n, int m, int d, const int* bill) {
    int* seen = (int*)calloc(m, sizeof(int));
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        if (j > d) seen[bill[j - d - 1] % m]--;
        int r = bill[j] % m;
        pairs += seen[(m - r) % m];
        seen[r]++;
    }
    free(seen);
    return pairs;
}

int main(void) {
    int n, m, d;
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    int* bill = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &bill[i]);
    printf("%lld\n", count_pairs(n, m, d, bill));
    free(bill);
    return 0;
}
