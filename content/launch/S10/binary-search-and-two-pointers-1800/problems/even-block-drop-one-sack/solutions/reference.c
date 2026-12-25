#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* table[j * n + i] is the position of the best value in i .. i + 2^j - 1; sign picks max (1) or min (-1). */
static int better(const int* w, int sign, int p, int q) {
    if (p < 0) return q;
    if (q < 0) return p;
    return sign * w[p] >= sign * w[q] ? p : q;
}

static int ask(const int* table, int n, const int* w, int sign, int from, int to) {
    if (from > to) return -1;
    int j = 31 - __builtin_clz(to - from + 1);
    return better(w, sign, table[j * n + from], table[j * n + to - (1 << j) + 1]);
}
/* w holds n weights. Writes the length of the block and its start (counted from 1). */
void longest_even(int n, int d, const int* w, int* length, int* start) {
    int* table[2];
    for (int t = 0; t < 2; t++) {
        int sign = t ? -1 : 1;
        table[t] = (int*)malloc(17 * n * sizeof(int));
        for (int i = 0; i < n; i++) table[t][i] = i;
        for (int j = 1; (1 << j) <= n; j++)
            for (int i = 0; i + (1 << j) <= n; i++)
                table[t][j * n + i] = better(w, sign, table[t][(j - 1) * n + i], table[t][(j - 1) * n + i + (1 << (j - 1))]);
    }
    int left = 0;
    *length = 0;
    *start = 0;
    for (int right = 0; right < n; right++) {
        while (right - left >= 2) {
            int end[2], second[2];
            for (int t = 0; t < 2; t++) {
                int sign = t ? -1 : 1;
                int p = ask(table[t], n, w, sign, left, right);
                int q = better(w, sign, ask(table[t], n, w, sign, left, p - 1), ask(table[t], n, w, sign, p + 1, right));
                end[t] = w[p];
                second[t] = w[q];
            }
            if (second[0] - end[1] <= d || end[0] - second[1] <= d) break;
            left++;
        }
        if (right - left + 1 > *length) {
            *length = right - left + 1;
            *start = left + 1;
        }
    }
    free(table[0]);
    free(table[1]);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int length, start;
    longest_even(n, d, w, &length, &start);
    printf("%d %d\n", length, start);
    free(w);
    return 0;
}
