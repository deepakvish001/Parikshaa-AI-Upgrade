#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries holds l and r of each query one after the other; write one length per query into answer. */
void longest_handover(const char* s, const char* partner, int q, const int* queries, int* answer) {
    int n = strlen(s), m = 2 * n + 1;
    int* u = (int*)malloc(m * sizeof(int));
    int* d = (int*)malloc(m * sizeof(int));
    int mate[27];
    mate[26] = 26;
    for (int i = 0; i < 26; i++) mate[i] = partner[i] - 'a';
    for (int c = 0; c < m; c++) {
        u[c] = c % 2 ? s[c / 2] - 'a' : 26;
        d[c] = -1;
    }
    int centre = 0, right = 0;
    for (int c = 0; c < m; c++) {
        if (mate[u[c]] == u[c]) {
            int k = 0;
            if (c < right) k = d[2 * centre - c] < right - c ? d[2 * centre - c] : right - c;
            while (k < c && c + k + 1 < m && mate[u[c + k + 1]] == u[c - k - 1]) k++;
            d[c] = k;
            if (c + k > right) centre = c, right = c + k;
        }
    }
    static int* tables[2][18];
    for (int parity = 0; parity < 2; parity++) {
        int size = (m - parity + 1) / 2;
        tables[parity][0] = (int*)malloc(size * sizeof(int));
        for (int i = 0; i < size; i++) tables[parity][0][i] = d[2 * i + parity];
        for (int h = 1; 1 << h <= size; h++) {
            int half = 1 << (h - 1), length = size - (1 << h) + 1;
            tables[parity][h] = (int*)malloc(length * sizeof(int));
            for (int i = 0; i < length; i++) {
                int a = tables[parity][h - 1][i], b = tables[parity][h - 1][i + half];
                tables[parity][h][i] = a > b ? a : b;
            }
        }
    }
    for (int t = 0; t < q; t++) {
        int l = queries[2 * t], r = queries[2 * t + 1];
        int lo = 2 * l - 2, hi = 2 * r, best = 0;
        for (int parity = 0; parity < 2; parity++) {
            int low = 0, high = (r - l + 1 - parity) / 2;
            while (low <= high) {
                int mid = (low + high) / 2, length = parity + 2 * mid;
                int works = length == 0;
                if (!works) {
                    int i = (lo + length - parity) / 2, j = (hi - length - parity) / 2;
                    int h = 31 - __builtin_clz(j - i + 1);
                    works = tables[parity][h][i] >= length || tables[parity][h][j - (1 << h) + 1] >= length;
                }
                if (works) {
                    if (length > best) best = length;
                    low = mid + 1;
                } else high = mid - 1;
            }
        }
        answer[t] = best;
    }
    free(u);
    free(d);
}

int main(void) {
    int n, q;
    static char s[100005], partner[30];
    if (scanf("%d %d %100000s %26s", &n, &q, s, partner) != 4) return 0;
    int* queries = (int*)malloc(2 * q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < 2 * q; k++) scanf("%d", &queries[k]);
    longest_handover(s, partner, q, queries, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    free(queries);
    free(answer);
    return 0;
}
