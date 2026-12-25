#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* roles[h - 1] is the role of height h. Returns the number of matching orders, mod 1000000007. */
long long count_lineups(int n, const char* roles) {
    const long long mod = 1000000007;
    static long long a[3002], b[3002];
    long long* ways = a;
    long long* nxt = b;
    ways[0] = 1;
    long long done = 0;
    for (int i = 0; i < n; i++) {
        char role = roles[i];
        memset(nxt, 0, sizeof(a));
        for (int c = 0; c <= i && c < n; c++) {
            long long v = ways[c];
            if (!v) continue;
            if (role == 'V' || role == '?') nxt[c + 1] = (nxt[c + 1] + v * (c + 1)) % mod;
            if (role == 'S' || role == '?') nxt[c] = (nxt[c] + v * (2 * c + 2)) % mod;
            if (role == 'P' || role == '?') {
                if (c) nxt[c - 1] = (nxt[c - 1] + v * (c + 1)) % mod;
                else if (i == n - 1) done = v;
            }
        }
        long long* t = ways; ways = nxt; nxt = t;
    }
    return done;
}

int main(void) {
    int n;
    static char roles[3005];
    if (scanf("%d %3000s", &n, roles) != 2) return 0;
    printf("%lld\n", count_lineups(n, roles));
    return 0;
}
