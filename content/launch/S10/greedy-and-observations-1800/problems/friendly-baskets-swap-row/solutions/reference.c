#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pu[i], pv[i] is the i-th friendly pair. Writes the smallest reachable row into out. */
void best_line(int n, int m, const int* row, int k, const int* pu, const int* pv, int* out) {
    int friends[9][9] = {{0}};
    for (int x = 1; x <= m; x++) friends[x][x] = 1;
    for (int i = 0; i < k; i++) friends[pu[i]][pv[i]] = friends[pv[i]][pu[i]] = 1;
    int first[9], head[9];
    int* next = (int*)malloc(n * sizeof(int));
    for (int x = 1; x <= m; x++) first[x] = n;
    for (int i = n - 1; i >= 0; i--) {
        next[i] = first[row[i]];
        first[row[i]] = i;
    }
    for (int x = 1; x <= m; x++) head[x] = first[x];
    for (int step = 0; step < n; step++) {
        for (int x = 1; x <= m; x++) {
            if (head[x] == n) continue;
            int open = 1;
            for (int y = 1; y <= m; y++)
                if (!friends[x][y] && head[y] < head[x]) open = 0;
            if (open) {
                out[step] = x;
                head[x] = next[head[x]];
                break;
            }
        }
    }
    free(next);
}

int main(void) {
    int n, m, k;
    static int row[100005], out[100005], pu[40], pv[40];
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &row[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &pu[i], &pv[i]);
    best_line(n, m, row, k, pu, pv, out);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    return 0;
}
