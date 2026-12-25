#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_plans(int n, int k, int lo, int hi) {
    const long long mod = 1000000007LL;
    static int ways[3001][3001];
    static int total[3001];
    for (int i = 1; i <= n; i++) {
        for (int len = lo; len <= hi && len <= i; len++) {
            long long now = k;
            if (len < i) {
                long long before = (total[i - len] - ways[i - len][len] + mod) % mod;
                now = before * (k - 1) % mod;
            }
            ways[i][len] = (int)now;
            total[i] = (int)((total[i] + now) % mod);
        }
    }
    return total[n];
}

int main(void) {
    int n, k, lo, hi;
    if (scanf("%d %d %d %d", &n, &k, &lo, &hi) != 4) return 0;
    printf("%d\n", count_plans(n, k, lo, hi));
    return 0;
}
