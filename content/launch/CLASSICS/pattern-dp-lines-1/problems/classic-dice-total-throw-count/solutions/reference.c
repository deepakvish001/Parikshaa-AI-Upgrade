#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* Return the number of throws of n dice with k faces that total t, modulo MOD. */
long long count_throws(int n, int k, int t) {
    static long long rows[2][5001];
    memset(rows, 0, sizeof rows);
    rows[0][0] = 1;
    for (int die = 1; die <= n; die++) {
        long long* prev = rows[(die - 1) % 2];
        long long* cur = rows[die % 2];
        memset(cur, 0, sizeof rows[0]);
        long long window = 0;
        int top = die * k < t ? die * k : t;
        for (int s = 1; s <= top; s++) {
            window += prev[s - 1];
            if (s > k) window -= prev[s - k - 1];
            cur[s] = window % MOD;
        }
    }
    return rows[n % 2][t];
}

int main(void) {
    int n, k, t;
    if (scanf("%d %d %d", &n, &k, &t) != 3) return 0;
    printf("%lld\n", count_throws(n, k, t));
    return 0;
}
