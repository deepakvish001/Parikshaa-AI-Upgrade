#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* up[i] is the next station after i (0 = none). Query i is (from[i], k[i]); write answers[i]. */
void kth_stop(int n, const int* up, int q, const int* from, const int* k, int* answers) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    int* table = (int*)malloc(sizeof(int) * levels * (n + 1));
    for (int v = 0; v <= n; v++) table[v] = up[v];
    for (int j = 1; j < levels; j++) {
        int* prev = table + (j - 1) * (n + 1);
        for (int v = 0; v <= n; v++) table[j * (n + 1) + v] = prev[prev[v]];
    }
    for (int i = 0; i < q; i++) {
        if (k[i] >= n) {
            answers[i] = -1;
            continue;
        }
        int v = from[i];
        for (int j = 0; j < levels && (k[i] >> j) > 0; j++) {
            if ((k[i] >> j) & 1) v = table[j * (n + 1) + v];
        }
        answers[i] = v ? v : -1;
    }
    free(table);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &up[i]);
    int* from = (int*)malloc(sizeof(int) * q);
    int* k = (int*)malloc(sizeof(int) * q);
    int* answers = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%d %d", &from[i], &k[i]);
    kth_stop(n, up, q, from, k, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(up);
    free(from);
    free(k);
    free(answers);
    return 0;
}
