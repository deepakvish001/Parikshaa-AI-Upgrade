#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int loudest_second(int n, int T, const int* p, int* loudness) {
    int* have = (int*)calloc(T + 1, sizeof(int));
    int* loud = (int*)calloc(T + 1, sizeof(int));
    for (int i = 0; i < n; i++)
        if (p[i] <= T) have[p[i]]++;
    for (int q = 1; q <= T; q++) {
        if (have[q] == 0) continue;
        for (int s = q; s <= T; s += q) loud[s] += have[q];
    }
    int best = 1;
    for (int s = 2; s <= T; s++)
        if (loud[s] > loud[best]) best = s;
    *loudness = loud[best];
    free(have);
    free(loud);
    return best;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int loudness;
    int second = loudest_second(n, T, p, &loudness);
    printf("%d %d\n", second, loudness);
    free(p);
    return 0;
}
