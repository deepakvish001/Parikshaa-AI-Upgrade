#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* -1 in right or down: no road can be built there. Returns the smallest price or -1. */
long long road_cost(int n, int m, int jars[][11], int right[][11], int down[][11]) {
    const long long far_off = 1000000000000000LL;
    int size = 1 << m;
    /* bit j: a road crosses the border in column j; closed / opened: no road / a road comes from the left hut */
    long long* closed = (long long*)malloc(size * sizeof(long long));
    long long* opened = (long long*)malloc(size * sizeof(long long));
    for (int a = 0; a < size; a++) closed[a] = far_off;
    closed[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int a = 0; a < size; a++) opened[a] = far_off;
        for (int j = 0; j < m; j++) {
            int odd = jars[i][j] % 2;
            long long r = j + 1 < m && right[i][j] >= 0 ? right[i][j] : far_off;
            long long d = i + 1 < n && down[i][j] >= 0 ? down[i][j] : far_off;
            int bit = 1 << j;
            for (int a = 0; a < size; a++) {
                if (a & bit) continue;
                int b = a | bit;
                long long same = closed[a] < opened[b] ? closed[a] : opened[b];
                long long other = closed[b] < opened[a] ? closed[b] : opened[a];
                if (odd) {
                    long long t = same;
                    same = other;
                    other = t;
                }
                closed[a] = same;
                opened[b] = same + r + d;
                opened[a] = other + r;
                closed[b] = other + d;
            }
        }
    }
    long long best = closed[0] < far_off ? closed[0] : -1;
    free(closed);
    free(opened);
    return best;
}

int main(void) {
    static int jars[40][11], right[40][11], down[40][11];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m; j++) scanf("%d", &jars[i][j]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < m - 1; j++) scanf("%d", &right[i][j]);
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < m; j++) scanf("%d", &down[i][j]);
    printf("%lld\n", road_cost(n, m, jars, right, down));
    return 0;
}
