#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the answers of '?' into out and returns how many there are. */
int shed_queries(int m, int q, const char* sign, const int* x, int* out) {
    int half = (m + 1) / 2, lows = 1 << half, highs = 1 << (m - half);
    int* table = (int*)calloc((size_t)lows * highs, sizeof(int));
    int count = 0;
    for (int i = 0; i < q; i++) {
        int lo = x[i] & (lows - 1), hi = x[i] >> half;
        if (sign[i] == '?') {
            int total = table[hi * lows];
            for (int s = lo; s; s = (s - 1) & lo) total += table[hi * lows + s];
            out[count++] = total;
        } else {
            int delta = sign[i] == '+' ? 1 : -1;
            for (int h = hi; h < highs; h = (h + 1) | hi) table[h * lows + lo] += delta;
        }
    }
    free(table);
    return count;
}

int main(void) {
    int q, m;
    if (scanf("%d %d", &q, &m) != 2) return 0;
    char* sign = (char*)malloc(q);
    int* x = (int*)malloc(q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf(" %c %d", &sign[i], &x[i]);
    int count = shed_queries(m, q, sign, x, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    free(sign);
    free(x);
    free(out);
    return 0;
}
