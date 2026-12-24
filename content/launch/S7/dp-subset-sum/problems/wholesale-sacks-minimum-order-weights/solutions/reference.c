#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return how many weights in 1..m one order can have. */
int count_orders(int n, int m, const int* w, const int* lo, const int* hi) {
    static char can[100001], nxt[100001];
    can[0] = 1;
    for (int i = 0; i < n; i++) {
        long long x = w[i], a = lo[i], b = hi[i];
        if (a * x > m) continue;
        memcpy(nxt, can, sizeof(can));
        for (int r = 0; r < x && r <= m; r++) {
            int inside = 0;
            for (long long j = 0, s = r; s <= m; j++, s += x) {
                if (j >= a) inside += can[s - a * x];
                if (j > b) inside -= can[s - (b + 1) * x];
                if (inside > 0) nxt[s] = 1;
            }
        }
        memcpy(can, nxt, sizeof(can));
    }
    int total = 0;
    for (int s = 1; s <= m; s++) total += can[s];
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int w[100], lo[100], hi[100];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &w[i], &lo[i], &hi[i]);
    printf("%d\n", count_orders(n, m, w, lo, hi));
    return 0;
}
