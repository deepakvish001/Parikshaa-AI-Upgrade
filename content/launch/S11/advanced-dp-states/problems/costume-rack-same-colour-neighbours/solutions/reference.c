#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] costumes of colour i. Returns the number of rows with exactly k twin pairs, mod 1000000007. */
long long count_racks(int m, int k, const int* a) {
    const long long mod = 1000000007;
    static long long pick[302][302], ways[302], nxt[302];
    for (int i = 0; i < 302; i++) {
        pick[i][0] = 1;
        for (int j = 1; j <= i; j++) pick[i][j] = (pick[i - 1][j - 1] + pick[i - 1][j]) % mod;
    }
    memset(ways, 0, sizeof(ways));
    ways[0] = 1;
    int length = 0;
    for (int x = 0; x < m; x++) {
        int c = a[x], gaps = length + 1;
        memset(nxt, 0, sizeof(nxt));
        for (int s = 0; s <= length; s++) {
            if (!ways[s]) continue;
            for (int b = 1; b <= c && b <= gaps; b++) {
                long long base = ways[s] * pick[c - 1][b - 1] % mod;
                for (int j = b > gaps - s ? b - (gaps - s) : 0; j <= b && j <= s; j++) {
                    int t = s - j + c - b;
                    nxt[t] = (nxt[t] + base * pick[s][j] % mod * pick[gaps - s][b - j]) % mod;
                }
            }
        }
        memcpy(ways, nxt, sizeof(ways));
        length += c;
    }
    return k < length ? ways[k] : 0;
}

int main(void) {
    int m, k, a[300];
    if (scanf("%d %d", &m, &k) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_racks(m, k, a));
    return 0;
}
