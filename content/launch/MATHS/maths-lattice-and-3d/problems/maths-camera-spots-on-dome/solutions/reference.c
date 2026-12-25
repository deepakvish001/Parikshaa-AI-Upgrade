#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries holds lo and hi for each query. Write one count per query into answer. */
void count_spots(int R, int q, const int* queries, long long* answer) {
    int top = 2 * R;
    int* spf = (int*)calloc(top + 1, sizeof(int));
    for (int p = 2; p <= top; p++)
        if (!spf[p])
            for (int m = p; m <= top; m += p)
                if (!spf[m]) spf[m] = p;
    long long* ring = (long long*)calloc(R + 1, sizeof(long long));
    ring[R] = 1;
    for (int z = 0; z < R; z++) {
        int a = R - z, b = R + z;
        long long ways = 4;
        while (a > 1 || b > 1) {
            int p = 0;
            if (a > 1) p = spf[a];
            if (b > 1 && (p == 0 || spf[b] < p)) p = spf[b];
            int e = 0;
            while (a > 1 && a % p == 0) { a /= p; e++; }
            while (b > 1 && b % p == 0) { b /= p; e++; }
            if (p % 4 == 1) ways *= e + 1;
            else if (p % 4 == 3 && e % 2) ways = 0;
        }
        ring[z] = ways;
    }
    long long* below = (long long*)calloc(2 * R + 2, sizeof(long long));
    for (int z = -R; z <= R; z++) below[z + R + 1] = below[z + R] + ring[z < 0 ? -z : z];
    for (int i = 0; i < q; i++) answer[i] = below[queries[2 * i + 1] + R + 1] - below[queries[2 * i] + R];
    free(spf);
    free(ring);
    free(below);
}

int main(void) {
    int R, q;
    if (scanf("%d %d", &R, &q) != 2) return 0;
    int* queries = (int*)malloc(2 * q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 2 * q; i++) scanf("%d", &queries[i]);
    count_spots(R, q, queries, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    free(queries);
    free(answer);
    return 0;
}
