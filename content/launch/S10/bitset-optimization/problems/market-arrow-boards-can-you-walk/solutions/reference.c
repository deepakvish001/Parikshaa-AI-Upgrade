#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_tail(const void* x, const void* y) {
    return ((const int*)x)[0] - ((const int*)y)[0];
}

static uint64_t bits_[40001][32];

/* writes q characters and the ending zero into answer */
void can_walk(int n, int m, int arrows[][2], int q, int questions[][2], char* answer) {
    qsort(arrows, m, sizeof(arrows[0]), by_tail);
    for (int start = 0; start < q; start += 2048) {
        int size = q - start < 2048 ? q - start : 2048;
        memset(bits_, 0, sizeof(bits_[0]) * (n + 1));
        for (int j = 0; j < size; j++) bits_[questions[start + j][0]][j / 64] |= (uint64_t)1 << (j % 64);
        for (int i = 0; i < m; i++) {
            const uint64_t* from = bits_[arrows[i][0]];
            uint64_t* to = bits_[arrows[i][1]];
            for (int w = 0; w < 32; w++) to[w] |= from[w];
        }
        for (int j = 0; j < size; j++)
            answer[start + j] = (bits_[questions[start + j][1]][j / 64] >> (j % 64) & 1) ? '1' : '0';
    }
    answer[q] = 0;
}

int main(void) {
    static int arrows[40000][2], questions[30000][2];
    static char answer[30001];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &arrows[i][0], &arrows[i][1]);
    for (int j = 0; j < q; j++) scanf("%d %d", &questions[j][0], &questions[j][1]);
    can_walk(n, m, arrows, q, questions, answer);
    printf("%s\n", answer);
    return 0;
}
