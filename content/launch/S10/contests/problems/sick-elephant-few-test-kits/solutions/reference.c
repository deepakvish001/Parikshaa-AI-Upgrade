#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* trays holds bit masks of elephants. Returns the fewest tests in the worst case, or -1. */
int fewest_tests(int n, int m, const int* trays, int kits) {
    static int prev[1 << 14], cur[1 << 14];
    const int NEVER = 99;
    int full = (1 << n) - 1;
    for (int s = 0; s <= full; s++) {
        prev[s] = (s & (s - 1)) ? NEVER : 0;
        cur[s] = 0;
    }
    for (int k = 0; k < kits; k++) {
        for (int s = 1; s <= full; s++) {
            if (!(s & (s - 1))) continue;
            int best = NEVER;
            for (int j = 0; j < m; j++) {
                int a = s & trays[j];
                if (a && a != s) {
                    int worst = prev[a] > cur[s ^ a] ? prev[a] : cur[s ^ a];
                    if (worst + 1 < best) best = worst + 1;
                }
            }
            cur[s] = best;
        }
        memcpy(prev, cur, sizeof prev);
    }
    return prev[full] >= NEVER ? -1 : prev[full];
}

int main(void) {
    int n, m, kits;
    if (scanf("%d %d %d", &n, &m, &kits) != 3) return 0;
    static int trays[85];
    for (int j = 0; j < m; j++) {
        char row[20];
        scanf("%15s", row);
        trays[j] = 0;
        for (int i = 0; i < n; i++)
            if (row[i] == '1') trays[j] |= 1 << i;
    }
    printf("%d\n", fewest_tests(n, m, trays, kits));
    return 0;
}
