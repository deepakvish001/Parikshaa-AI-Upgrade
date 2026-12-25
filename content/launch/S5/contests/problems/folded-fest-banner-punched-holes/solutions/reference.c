#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Writes the square of the j-th hole for every j in js into squares. */
void hole_positions(int w, int k, int m, int* p, int q, const long long* js, long long* squares) {
    qsort(p, m, sizeof(int), up);
    for (int i = 0; i < q; i++) {
        long long piece = (js[i] - 1) / m, at = (js[i] - 1) % m;
        if (piece % 2 == 0)
            squares[i] = piece * w + p[at];
        else
            squares[i] = piece * w + w + 1 - p[m - 1 - at];
    }
}

int main(void) {
    int w, k, m, q;
    if (scanf("%d %d %d %d", &w, &k, &m, &q) != 4) return 0;
    int* p = (int*)malloc(m * sizeof(int));
    long long* js = (long long*)malloc(q * sizeof(long long));
    long long* squares = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%d", &p[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &js[i]);
    hole_positions(w, k, m, p, q, js, squares);
    for (int i = 0; i < q; i++) printf("%lld\n", squares[i]);
    free(p);
    free(js);
    free(squares);
    return 0;
}
