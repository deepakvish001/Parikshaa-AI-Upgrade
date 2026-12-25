#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows[i][j] is '1' when i and j are partners. Write n characters and a final 0 into side. */
void split_shifts(int n, char** rows, char* side) {
    static unsigned long long adj[600][10], removed[600][10];
    unsigned long long odd[10] = {0}, ones[10] = {0};
    for (int i = 0; i < n; i++) {
        int degree = 0;
        for (int j = 0; j < n; j++)
            if (rows[i][j] == '1') {
                adj[i][j >> 6] |= 1ULL << (j & 63);
                degree++;
            }
        if (degree % 2) odd[i >> 6] |= 1ULL << (i & 63);
    }
    static int gone[600];
    int size = 0;
    for (;;) {
        int v = 0;
        while (v < n && !(odd[v >> 6] >> (v & 63) & 1)) v++;
        if (v == n) break;
        unsigned long long* near = removed[size];
        memcpy(near, adj[v], sizeof(adj[v]));
        for (int u = 0; u < n; u++) {
            if (!(near[u >> 6] >> (u & 63) & 1)) continue;
            for (int w = 0; w < 10; w++) adj[u][w] ^= near[w];
            adj[u][u >> 6] ^= 1ULL << (u & 63);
            adj[u][v >> 6] &= ~(1ULL << (v & 63));
        }
        for (int w = 0; w < 10; w++) odd[w] ^= near[w];
        odd[v >> 6] &= ~(1ULL << (v & 63));
        gone[size++] = v;
    }
    for (int i = 0; i < n; i++) side[i] = '0';
    side[n] = 0;
    for (int k = size - 1; k >= 0; k--) {
        int v = gone[k], count = 0;
        for (int w = 0; w < 10; w++) count += __builtin_popcountll(removed[k][w] & ones[w]);
        if (count % 2 == 0) {
            side[v] = '1';
            ones[v >> 6] |= 1ULL << (v & 63);
        }
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(n + 1);
        scanf("%s", rows[i]);
    }
    char* side = (char*)malloc(n + 1);
    split_shifts(n, rows, side);
    printf("%s\n", side);
    return 0;
}
