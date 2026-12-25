#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_dull(int* jump, int x) {
    while (jump[x] != x) {
        jump[x] = jump[jump[x]];
        x = jump[x];
    }
    return x;
}

/* nights holds l, r pairs and asks holds a, b, k triples. Write one answer for each inspector. */
void first_nights(int n, int m, const int* nights, int q, const int* asks, int* answers) {
    enum { BITS = 15 };
    int* row = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc(n * sizeof(int));
    int* jump = (int*)malloc((n + 2) * sizeof(int));
    int* zeros = (int*)calloc((size_t)BITS * (n + 1), sizeof(int));
    int count[BITS];
    for (int i = 0; i < n; i++) row[i] = m + 1;
    for (int i = 0; i < n + 2; i++) jump[i] = i;
    for (int night = 1; night <= m; night++) {
        int r = nights[2 * night - 1];
        for (int x = find_dull(jump, nights[2 * night - 2]); x <= r; x = find_dull(jump, x)) {
            row[x - 1] = night;
            jump[x] = x + 1;
        }
    }
    for (int bit = BITS - 1; bit >= 0; bit--) {
        int* z = zeros + (size_t)bit * (n + 1);
        for (int i = 0; i < n; i++) z[i + 1] = z[i] + 1 - (row[i] >> bit & 1);
        count[bit] = z[n];
        int low = 0, high = z[n];
        for (int i = 0; i < n; i++) {
            if (row[i] >> bit & 1) next[high++] = row[i];
            else next[low++] = row[i];
        }
        memcpy(row, next, n * sizeof(int));
    }
    for (int j = 0; j < q; j++) {
        int lo = asks[3 * j] - 1, hi = asks[3 * j + 1], k = asks[3 * j + 2], value = 0;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int* z = zeros + (size_t)bit * (n + 1);
            int zl = z[lo], zr = z[hi];
            if (k <= zr - zl) {
                lo = zl;
                hi = zr;
            } else {
                k -= zr - zl;
                value |= 1 << bit;
                lo = count[bit] + lo - zl;
                hi = count[bit] + hi - zr;
            }
        }
        answers[j] = value <= m ? value : -1;
    }
    free(row);
    free(next);
    free(jump);
    free(zeros);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* nights = (int*)malloc(2 * (size_t)m * sizeof(int));
    int* asks = (int*)malloc(3 * (size_t)q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &nights[i]);
    for (int i = 0; i < 3 * q; i++) scanf("%d", &asks[i]);
    first_nights(n, m, nights, q, asks, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    free(nights);
    free(asks);
    free(answers);
    return 0;
}
