#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes at most K turns into turns and returns how many. */
int stamp_ring(int m, int n, const int* p, int K, int* turns) {
    int rounds = (int)ceil((double)m / n * log((double)n));
    long long x = 20011;
    char* done = (char*)malloc(m);
    while (1) {
        memset(done, 0, m);
        int q = 0;
        for (int r = 0; r < rounds; r++) {
            x = x * 48271 % 2147483647;
            int t = (int)(x % m);
            turns[q++] = t;
            for (int i = 0; i < n; i++) done[(p[i] + t) % m] = 1;
        }
        int peg = 0;
        while (peg < m && done[peg]) peg++;
        while (peg < m && q < K) {
            int t = (peg - p[0] + m) % m;
            turns[q++] = t;
            for (int i = 0; i < n; i++) done[(p[i] + t) % m] = 1;
            while (peg < m && done[peg]) peg++;
        }
        if (peg == m) {
            free(done);
            return q;
        }
    }
}

int main(void) {
    int m, n, K;
    if (scanf("%d %d %d", &m, &n, &K) != 3) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int* turns = (int*)malloc((K + 1) * sizeof(int));
    int q = stamp_ring(m, n, p, K, turns);
    printf("%d\n", q);
    for (int i = 0; i < q; i++) printf("%d%c", turns[i], i + 1 < q ? ' ' : '\n');
    free(p);
    free(turns);
    return 0;
}
