#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long m00, m01, m10, m11;
} Matrix;

static long long less(long long u, long long v) {
    return u < v ? u : v;
}

static Matrix join(Matrix p, Matrix r) {
    Matrix out = {less(p.m00 + r.m00, p.m01 + r.m10), less(p.m00 + r.m01, p.m01 + r.m11),
                  less(p.m10 + r.m00, p.m11 + r.m10), less(p.m10 + r.m01, p.m11 + r.m11)};
    return out;
}

static Matrix leaf(long long letters, long long counter, long long van) {
    Matrix out = {letters, letters, counter + less(letters, van), counter};
    return out;
}

/* changes holds 4 numbers i, x, y, z for each change. Write the answer after change k into answer[k]. */
void sorted_letters(int n, int q, const int* a, const int* c, const int* w, const int* changes, long long* answer) {
    int size = 1;
    while (size < n) size *= 2;
    const long long far = 1000000000000000000LL;
    Matrix* node = (Matrix*)malloc(2 * size * sizeof(Matrix));
    Matrix none = {0, far, far, 0};
    for (int k = 0; k < 2 * size; k++) node[k] = none;
    for (int k = 0; k < n; k++) node[size + k] = leaf(a[k], c[k], w[k]);
    for (int k = size - 1; k > 0; k--) node[k] = join(node[2 * k], node[2 * k + 1]);
    for (int t = 0; t < q; t++) {
        const int* change = changes + 4 * t;
        int k = size + change[0] - 1;
        node[k] = leaf(change[1], change[2], change[3]);
        for (k /= 2; k > 0; k /= 2) node[k] = join(node[2 * k], node[2 * k + 1]);
        answer[t] = less(node[1].m00, node[1].m11);
    }
    free(node);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* changes = (int*)malloc(4 * q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &changes[i]);
    sorted_letters(n, q, a, c, w, changes, answer);
    for (int k = 0; k < q; k++) printf("%lld\n", answer[k]);
    free(a);
    free(c);
    free(w);
    free(changes);
    free(answer);
    return 0;
}
