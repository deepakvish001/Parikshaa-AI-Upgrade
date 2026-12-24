#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_comfort(int n, int (*gear)[3], int W, int V) {
    static int best[101][101];
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= gear[i][0]; w--)
            for (int v = V; v >= gear[i][1]; v--) {
                int taken = best[w - gear[i][0]][v - gear[i][1]] + gear[i][2];
                if (taken > best[w][v]) best[w][v] = taken;
            }
    }
    return best[W][V];
}

int main(void) {
    int n, W, V;
    if (scanf("%d %d %d", &n, &W, &V) != 3) return 0;
    static int gear[100][3];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &gear[i][0], &gear[i][1], &gear[i][2]);
    printf("%d\n", best_comfort(n, gear, W, V));
    return 0;
}
