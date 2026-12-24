#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int smallest_fee(int n, int m, const int* u, const int* v, const int* w) {
    int left = 0, right = 0;
    for (int i = 0; i < m; i++)
        if (-w[i] > right) right = -w[i];
    while (left < right) {
        int mid = (left + right) / 2;
        long long low[201] = {0};
        int changed = 1;
        for (int round = 0; round < n && changed; round++) {
            changed = 0;
            for (int i = 0; i < m; i++) {
                if (low[u[i]] + w[i] + mid < low[v[i]]) {
                    low[v[i]] = low[u[i]] + w[i] + mid;
                    changed = 1;
                }
            }
        }
        if (changed) left = mid + 1;
        else right = mid;
    }
    return left;
}

int main(void) {
    static int u[1000], v[1000], w[1000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%d\n", smallest_fee(n, m, u, v, w));
    return 0;
}
