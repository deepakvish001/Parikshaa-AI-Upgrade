#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int trolley_routes(int n, int m) {
    const int mod = 1000000007;
    int across[700] = {0};
    int down[700] = {0};
    int total = 0;
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < m; c++) {
            down[c] = across[c];
            across[c] = c > 0 ? (across[c - 1] + down[c - 1]) % mod : 0;
            if (r == 0 && c == 0) across[0] = 1;
            total = (across[c] + down[c]) % mod;
        }
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    printf("%d\n", trolley_routes(n, m));
    return 0;
}
