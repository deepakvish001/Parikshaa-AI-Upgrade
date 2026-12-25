#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static uint64_t levels_[60][300][5];

static void move_boards(int b, const uint64_t* boards, uint64_t* result) {
    uint64_t out[5] = {0};
    for (int w = 0; w < 5; w++)
        for (uint64_t rest = boards[w]; rest; rest &= rest - 1) {
            const uint64_t* row = levels_[b][w * 64 + __builtin_ctzll(rest)];
            for (int x = 0; x < 5; x++) out[x] |= row[x];
        }
    memcpy(result, out, sizeof(out));
}

void after_arrows(int n, int m, const int* u, const int* v, int q, const int* s, const long long* k, int* answers) {
    for (int i = 0; i < m; i++) levels_[0][u[i] - 1][(v[i] - 1) / 64] |= (uint64_t)1 << ((v[i] - 1) % 64);
    for (int b = 1; b < 60; b++)
        for (int i = 0; i < n; i++) move_boards(b - 1, levels_[b - 1][i], levels_[b][i]);
    for (int j = 0; j < q; j++) {
        uint64_t boards[5] = {0};
        boards[(s[j] - 1) / 64] = (uint64_t)1 << ((s[j] - 1) % 64);
        for (int b = 0; b < 60; b++)
            if (k[j] >> b & 1) move_boards(b, boards, boards);
        answers[j] = 0;
        for (int w = 0; w < 5; w++) answers[j] += __builtin_popcountll(boards[w]);
    }
}

int main(void) {
    static int u[30000], v[30000], s[200], answers[200];
    static long long k[200];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int j = 0; j < q; j++) scanf("%d %lld", &s[j], &k[j]);
    after_arrows(n, m, u, v, q, s, k, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
