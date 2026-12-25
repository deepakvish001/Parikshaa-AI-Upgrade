#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* cables[i] joins cables[i][0] and cables[i][1]; write the answer after cable i into answers[i]. */
void shift_gaps(int n, int m, int (*cables)[2], int* answers) {
    int* parent = malloc((n + 1) * sizeof(int));
    int* degree = calloc(n + 1, sizeof(int));
    int* odd = calloc(n + 1, sizeof(int));
    int* parity = calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    int odd_boxes = 0, stuck = 0;
    for (int i = 0; i < m; i++) {
        int a = root_of(parent, cables[i][0]), b = root_of(parent, cables[i][1]);
        if (!odd[a] && parity[a]) stuck--;
        if (a != b) {
            if (!odd[b] && parity[b]) stuck--;
            parent[b] = a;
            odd[a] += odd[b];
            parity[a] ^= parity[b];
        }
        for (int j = 0; j < 2; j++) {
            int change = ++degree[cables[i][j]] % 2 ? 1 : -1;
            odd[a] += change;
            odd_boxes += change;
        }
        parity[a] ^= 1;
        if (!odd[a] && parity[a]) stuck++;
        answers[i] = odd_boxes + 2 * stuck;
    }
    free(parent);
    free(degree);
    free(odd);
    free(parity);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*cables)[2] = malloc(m * sizeof *cables);
    int* answers = malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &cables[i][0], &cables[i][1]);
    shift_gaps(n, m, cables, answers);
    for (int i = 0; i < m; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
