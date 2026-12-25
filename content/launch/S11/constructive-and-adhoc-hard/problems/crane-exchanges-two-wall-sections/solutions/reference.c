#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes a, b, c, d of every move into moves[] and returns the number of moves. p may be changed. */
int swap_sections(int n, int* p, int* moves) {
    int q_moves = 0;
    int* part = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) {
        int j = i;
        while (p[j] != i + 1) j++;
        if (j == i) continue;
        int s = i;
        for (int x = i + 1; x < j; x++)
            if (p[x] > p[s]) s = x;
        int y = p[s], q = n;
        if (y < n) {
            q = j;
            while (p[q] != y + 1) q++;
        }
        memcpy(part, p + j, sizeof(int) * (q - j));
        memcpy(part + q - j, p + s + 1, sizeof(int) * (j - s - 1));
        memcpy(part + q - s - 1, p + i, sizeof(int) * (s + 1 - i));
        memcpy(p + i, part, sizeof(int) * (q - i));
        moves[4 * q_moves] = i + 1;
        moves[4 * q_moves + 1] = s + 1;
        moves[4 * q_moves + 2] = j + 1;
        moves[4 * q_moves + 3] = q;
        q_moves++;
    }
    free(part);
    return q_moves;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        int* p = (int*)malloc(sizeof(int) * n);
        for (int i = 0; i < n; i++) scanf("%d", &p[i]);
        int* moves = (int*)malloc(sizeof(int) * (4 * n + 4));
        int q = swap_sections(n, p, moves);
        printf("%d\n", q);
        for (int i = 0; i < q; i++) printf("%d %d %d %d\n", moves[4 * i], moves[4 * i + 1], moves[4 * i + 2], moves[4 * i + 3]);
        free(p);
        free(moves);
    }
    return 0;
}
