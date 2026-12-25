#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353

static void subset_sums(long long* v, int size, int sign) {
    for (int h = 1; h < size; h *= 2)
        for (int s = 0; s < size; s += 2 * h)
            for (int j = s; j < s + h; j++) v[j + h] += sign * v[j];
}

/* a[t], b[u] are the stall counts. Writes the 2^k totals modulo 998244353 into result. */
void fair_split(int k, int d, const int* a, const int* b, int* result) {
    int size = 1 << k;
    int* bits = (int*)calloc(size, sizeof(int));
    for (int s = 1; s < size; s++) bits[s] = bits[s >> 1] + (s & 1);
    long long* f = (long long*)calloc((size_t)size * (k + 1), sizeof(long long));
    long long* g = (long long*)calloc((size_t)size * (k + 1), sizeof(long long));
    long long* total = (long long*)calloc((size_t)size * (k + 1), sizeof(long long));
    for (int s = 0; s < size; s++) {
        f[(size_t)bits[s] * size + s] = a[s];
        g[(size_t)bits[s] * size + s] = b[s];
    }
    for (int r = 0; r <= k; r++) {
        subset_sums(f + (size_t)r * size, size, 1);
        subset_sums(g + (size_t)r * size, size, 1);
    }
    for (int i = 0; i <= k; i++)
        for (int j = 0; i + j <= k; j++)
            if (abs(i - j) <= d)
                for (int s = 0; s < size; s++) total[(size_t)(i + j) * size + s] += f[(size_t)i * size + s] * g[(size_t)j * size + s];
    for (int r = 0; r <= k; r++) {
        subset_sums(total + (size_t)r * size, size, -1);
        for (int s = 0; s < size; s++)
            if (bits[s] == r) result[s] = total[(size_t)r * size + s] % M;
    }
    free(bits);
    free(f);
    free(g);
    free(total);
}

int main(void) {
    int k, d;
    if (scanf("%d %d", &k, &d) != 2) return 0;
    int size = 1 << k;
    int* a = (int*)malloc(size * sizeof(int));
    int* b = (int*)malloc(size * sizeof(int));
    int* r = (int*)malloc(size * sizeof(int));
    for (int i = 0; i < size; i++) scanf("%d", &a[i]);
    for (int i = 0; i < size; i++) scanf("%d", &b[i]);
    fair_split(k, d, a, b, r);
    for (int i = 0; i < size; i++) printf("%d%c", r[i], i + 1 < size ? ' ' : '\n');
    return 0;
}
