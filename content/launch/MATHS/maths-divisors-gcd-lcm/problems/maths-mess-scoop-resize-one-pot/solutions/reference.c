#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int x, int y) {
    while (y) { int t = x % y; x = y; y = t; }
    return x;
}

void best_scoop(int n, const int *a, int *out_g, int *out_cost) {
    static int suffix[100005];
    suffix[n] = 0;
    for (int i = n - 1; i >= 0; i--) suffix[i] = common(suffix[i + 1], a[i]);
    int left = 0, bestG = 0, bestCost = 0;
    for (int i = 0; i < n; i++) {
        int g = common(left, suffix[i + 1]);
        int down = a[i] - a[i] % g;
        int cost = 1000000000;
        if (down >= 1) cost = a[i] - down;
        if ((long long)down + g <= 1000000000LL && down + g - a[i] < cost) cost = down + g - a[i];
        if (g > bestG || (g == bestG && cost < bestCost)) {
            bestG = g;
            bestCost = cost;
        }
        left = common(left, a[i]);
    }
    *out_g = bestG;
    *out_cost = bestCost;
}

int main(void) {
    static int a[100005];
    int n, g, cost;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    best_scoop(n, a, &g, &cost);
    printf("%d %d\n", g, cost);
    return 0;
}
