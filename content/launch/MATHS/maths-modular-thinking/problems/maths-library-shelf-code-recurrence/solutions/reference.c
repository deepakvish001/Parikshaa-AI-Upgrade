#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into out the codes of the shelves numbered in wanted (from 1). */
void shelf_codes(int m, int p, int q, int a, int b, const long long* wanted, int t, int* out) {
    int* first = (int*)malloc(m * m * sizeof(int));
    int* codes = (int*)malloc((m * m + 1) * sizeof(int));
    memset(first, -1, m * m * sizeof(int));
    int size = 0, x = a, y = b;
    while (first[x * m + y] < 0) {
        first[x * m + y] = size;
        codes[size++] = x;
        int z = (p * y + q * x) % m;
        x = y;
        y = z;
    }
    long long start = first[x * m + y], period = size - start;
    for (int k = 0; k < t; k++) {
        long long i = wanted[k] - 1;
        if (i >= size) i = start + (i - start) % period;
        out[k] = codes[i];
    }
    free(first);
    free(codes);
}

int main(void) {
    int m, p, q, a, b, t;
    if (scanf("%d %d %d %d %d %d", &m, &p, &q, &a, &b, &t) != 6) return 0;
    long long* wanted = (long long*)malloc(t * sizeof(long long));
    int* out = (int*)malloc(t * sizeof(int));
    for (int i = 0; i < t; i++) scanf("%lld", &wanted[i]);
    shelf_codes(m, p, q, a, b, wanted, t, out);
    for (int i = 0; i < t; i++) printf("%d%c", out[i], i + 1 < t ? ' ' : '\n');
    free(wanted);
    free(out);
    return 0;
}
