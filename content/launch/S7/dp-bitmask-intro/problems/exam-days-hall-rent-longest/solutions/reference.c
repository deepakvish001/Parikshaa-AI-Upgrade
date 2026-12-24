#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int least_rent(int n, const int* length, const int* clash, int h) {
    int size = 1 << n;
    static int rent[1 << 14], dp[1 << 14];
    static char fine[1 << 14];
    fine[0] = 1;
    for (int s = 1; s < size; s++) {
        int i = __builtin_ctz(s), rest = s & (s - 1);
        rent[s] = rent[rest] > length[i] ? rent[rest] : length[i];
        fine[s] = fine[rest] && !(clash[i] & rest) && __builtin_popcount(s) <= h;
    }
    for (int mask = 1; mask < size; mask++) {
        int low = mask & -mask, others = mask ^ low, best = 1000000000;
        for (int sub = others;; sub = (sub - 1) & others) {
            int day = sub | low;
            if (fine[day] && dp[mask ^ day] + rent[day] < best) best = dp[mask ^ day] + rent[day];
            if (!sub) break;
        }
        dp[mask] = best;
    }
    return dp[size - 1];
}

int main(void) {
    int n, m, h, length[14], clash[14] = {0};
    if (scanf("%d %d %d", &n, &m, &h) != 3) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &length[i]) != 1) return 0;
    while (m--) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        clash[a - 1] |= 1 << (b - 1);
        clash[b - 1] |= 1 << (a - 1);
    }
    printf("%d\n", least_rent(n, length, clash, h));
    return 0;
}
