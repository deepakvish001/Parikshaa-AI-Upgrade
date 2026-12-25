#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long choose[205][205];

static long long at_most(int n, int m, int limit, const int* k, const int* know) {
    if (limit < 0) return 0;
    long long ways[205] = {1}, after[205];
    int room = limit;
    for (int v = m - 1; v >= 0; v--) {
        room += k[v];
        for (int j = 0; j <= n; j++) after[j] = 0;
        int top = room < know[v] ? room : know[v];
        for (int j = 0; j <= top; j++) {
            if (ways[j] == 0) continue;
            for (int x = 0; j + x <= top; x++) {
                after[j + x] = (after[j + x] + ways[j] * choose[know[v] - j][x]) % MOD;
            }
        }
        for (int j = 0; j <= n; j++) ways[j] = after[j];
    }
    return ways[n];
}

/* k has m entries, c has n entries. */
long long count_choices(int n, int m, int r, const int* k, const int* c) {
    int know[105] = {0};
    for (int i = 0; i <= n; i++) {
        choose[i][0] = 1;
        for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
    }
    for (int i = 0; i < n; i++)
        for (int v = 0; v < c[i]; v++) know[v]++;
    long long answer = at_most(n, m, r, k, know) - at_most(n, m, r - 1, k, know);
    return answer < 0 ? answer + MOD : answer;
}

int main(void) {
    int n, m, r, k[105], c[205];
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &k[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", count_choices(n, m, r, k, c));
    return 0;
}
