#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* levels holds a, b, c of each level and queries holds s, t of each query, one after the other. */
void expected_checks(int n, const int* levels, int q, const int* queries, long long* answer) {
    const long long M = 998244353;
    long long inverse[101];
    inverse[1] = 1;
    for (int v = 2; v <= 100; v++) inverse[v] = (M - (M / v) * inverse[M % v] % M) % M;
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    long long last = 0;
    for (int i = 0; i < n; i++) {
        last = (100 + levels[3 * i + 1] * last + levels[3 * i + 2] * total[i]) % M * inverse[levels[3 * i]] % M;
        total[i + 1] = (total[i] + last) % M;
    }
    for (int k = 0; k < q; k++) answer[k] = (total[queries[2 * k + 1]] - total[queries[2 * k]] + M) % M;
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* levels = (int*)malloc(3 * n * sizeof(int));
    int* queries = (int*)malloc(2 * q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &levels[i]);
    for (int k = 0; k < 2 * q; k++) scanf("%d", &queries[k]);
    expected_checks(n, levels, q, queries, answer);
    for (int k = 0; k < q; k++) printf("%lld\n", answer[k]);
    free(levels);
    free(queries);
    free(answer);
    return 0;
}
