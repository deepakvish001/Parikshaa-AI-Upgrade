#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_borders(int n, int L, const int* len) {
    static int ending[10005][100];
    static int total[10005];
    const int MOD = 1000000007;
    for (int t = 1; t <= L; t++) {
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            if (len[i] == t) ending[t][i] = 1;
            else if (len[i] < t) ending[t][i] = (total[t - len[i]] - ending[t - len[i]][i] + MOD) % MOD;
            sum += ending[t][i];
        }
        total[t] = sum % MOD;
    }
    return total[L];
}

int main(void) {
    int n, L, len[100];
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &len[i]);
    printf("%d\n", count_borders(n, L, len));
    return 0;
}
