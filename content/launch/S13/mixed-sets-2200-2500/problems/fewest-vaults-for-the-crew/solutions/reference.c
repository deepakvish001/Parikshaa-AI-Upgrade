#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* masks[i] has bit j if explorer i can read vault j. Returns the number of vaults (or -1) and writes the ways. */
int fewest_vaults(int n, int K, int G, const int* c, const int* h, const int* masks, int* ways_out) {
    int full = 1 << K;
    int* use = (int*)calloc(full, sizeof(int)); /* use[X]: hands that find work if only X counts and never runs empty */
    int* stock = (int*)calloc(full, sizeof(int));
    int* best = (int*)calloc(full, sizeof(int));
    int* met[3];
    for (int t = 0; t < 3; t++) met[t] = (int*)malloc(full * sizeof(int));
    for (int j = 1; j <= 3; j++) {
        /* met[t][A]: explorers with at least j hands and t matches so far; they need j matches */
        for (int t = 0; t < j; t++) memset(met[t], 0, full * sizeof(int));
        int crew = 0;
        for (int i = 0; i < n; i++) {
            if (h[i] >= j) met[0][masks[i]]++, crew++;
        }
        for (int b = 0; b < K; b++) {
            for (int X = 0; X < full; X++) {
                if (X >> b & 1) continue;
                int Y = X | 1 << b;
                for (int t = j - 1; t >= 0; t--) {
                    int cannot = met[t][X], can = met[t][Y];
                    met[t][X] = cannot + can;
                    met[t][Y] = cannot + (t ? met[t - 1][Y] : 0);
                }
            }
        }
        for (int X = 0; X < full; X++) {
            use[X] += crew;
            for (int t = 0; t < j; t++) use[X] -= met[t][X];
        }
    }
    for (int X = 0; X < full; X++) {
        for (int b = 0; b < K; b++) stock[X] += X >> b & 1 ? c[b] : 0;
        best[X] = use[X] - stock[X];
    }
    for (int b = 0; b < K; b++) {
        for (int U = 0; U < full; U++) {
            if ((U >> b & 1) && best[U ^ 1 << b] < best[U]) best[U] = best[U ^ 1 << b];
        }
    }
    int ways[17] = {0}, answer = -1;
    for (int U = 0; U < full; U++) {
        int total = best[U] + stock[U];
        if (total >= G) ways[__builtin_popcount(U)]++;
    }
    *ways_out = 0;
    for (int size = 0; size <= K && answer < 0; size++) {
        if (ways[size]) {
            answer = size;
            *ways_out = ways[size];
        }
    }
    free(use);
    free(stock);
    free(best);
    for (int t = 0; t < 3; t++) free(met[t]);
    return answer;
}

int main(void) {
    int n, K, G, ways, c[16];
    char text[20];
    if (scanf("%d %d %d", &n, &K, &G) != 3) return 0;
    for (int j = 0; j < K; j++) scanf("%d", &c[j]);
    int* h = (int*)malloc(n * sizeof(int));
    int* masks = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        scanf("%d %19s", &h[i], text);
        for (int j = 0; j < K; j++) masks[i] |= (text[j] - '0') << j;
    }
    int vaults = fewest_vaults(n, K, G, c, h, masks, &ways);
    if (vaults < 0) printf("-1\n");
    else printf("%d %d\n", vaults, ways);
    free(h);
    free(masks);
    return 0;
}
