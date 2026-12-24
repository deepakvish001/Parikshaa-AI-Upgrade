#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long shelf_cost(const char* s, const char* t, long long p, long long q, long long w) {
    static long long rows[3][1005];
    int n = strlen(s), m = strlen(t);
    for (int j = 0; j <= m; j++) rows[0][j] = j * p;
    for (int i = 1; i <= n; i++) {
        long long *row = rows[i % 3], *last = rows[(i + 2) % 3], *older = rows[(i + 1) % 3];
        row[0] = i * q;
        for (int j = 1; j <= m; j++) {
            long long best = last[j] + q;
            if (row[j - 1] + p < best) best = row[j - 1] + p;
            if (s[i - 1] == t[j - 1] && last[j - 1] < best) best = last[j - 1];
            if (i > 1 && j > 1 && s[i - 1] == t[j - 2] && s[i - 2] == t[j - 1] && older[j - 2] + w < best)
                best = older[j - 2] + w;
            row[j] = best;
        }
    }
    return rows[n % 3][m];
}

int main(void) {
    static char s[1005], t[1005];
    long long p, q, w;
    if (scanf("%1000s %1000s %lld %lld %lld", s, t, &p, &q, &w) != 5) return 0;
    printf("%lld\n", shelf_cost(s, t, p, q, w));
    return 0;
}
