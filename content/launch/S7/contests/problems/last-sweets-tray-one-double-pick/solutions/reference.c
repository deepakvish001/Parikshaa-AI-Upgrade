#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_lead(const int* v, int n) {
    static long long table[3][4][602];
    memset(table, 0, sizeof(table));
    for (int length = 1; length <= n; length++) {
        int cur = length % 3, p1 = (length + 2) % 3, p2 = (length + 1) % 3;
        for (int left = 0; left + length <= n; left++) {
            int right = left + length - 1;
            for (int mine = 0; mine < 2; mine++) {
                for (int his = 0; his < 2; his++) {
                    long long* after = table[p1][his * 2 + mine];
                    long long a = v[left] - after[left + 1];
                    long long b = v[right] - after[left];
                    long long best = a > b ? a : b;
                    if (mine && length >= 2) {
                        long long* rest = table[p2][his * 2];
                        long long c = v[left] + v[left + 1] - rest[left + 2];
                        long long d = v[right] + v[right - 1] - rest[left];
                        if (c > best) best = c;
                        if (d > best) best = d;
                    }
                    table[cur][mine * 2 + his][left] = best;
                }
            }
        }
    }
    return table[n % 3][3][0];
}

int main(void) {
    int n;
    static int v[600];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%lld\n", best_lead(v, n));
    return 0;
}
