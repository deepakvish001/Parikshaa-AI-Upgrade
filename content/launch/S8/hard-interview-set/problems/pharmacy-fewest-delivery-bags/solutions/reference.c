#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_bags(int n, const long long* weight, long long cap, int m, const int (*pairs)[2]) {
    static long long total[1 << 14];
    static int fits[1 << 14], best[1 << 14];
    int enemy[14] = {0}, full = 1 << n;
    for (int i = 0; i < m; i++) {
        int a = pairs[i][0] - 1, b = pairs[i][1] - 1;
        enemy[a] |= 1 << b;
        enemy[b] |= 1 << a;
    }
    fits[0] = 1;
    for (int s = 1; s < full; s++) {
        int low = __builtin_ctz(s), rest = s & (s - 1);
        total[s] = total[rest] + weight[low];
        fits[s] = fits[rest] && total[s] <= cap && !(enemy[low] & rest);
    }
    for (int s = 1; s < full; s++) {
        int low = s & -s, rest = s ^ low, found = n;
        for (int sub = rest;; sub = (sub - 1) & rest) {
            if (fits[sub | low] && best[rest ^ sub] + 1 < found) found = best[rest ^ sub] + 1;
            if (!sub) break;
        }
        best[s] = found;
    }
    return best[full - 1];
}

int main(void) {
    int n, m;
    long long cap, weight[14];
    static int pairs[200][2];
    if (scanf("%d %d %lld", &n, &m, &cap) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &weight[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &pairs[i][0], &pairs[i][1]);
    printf("%d\n", fewest_bags(n, weight, cap, m, (const int(*)[2])pairs));
    return 0;
}
