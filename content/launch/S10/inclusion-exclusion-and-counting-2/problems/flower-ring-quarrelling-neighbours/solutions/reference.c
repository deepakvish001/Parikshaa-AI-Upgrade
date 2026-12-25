#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static int total_plants, pair_count;
static int (*bad)[2];
static long long fact[100005], total;
static int degree[100005], boss[100005], group[100005];

static int root(int x) {
    while (boss[x] != x) x = boss[x];
    return x;
}

static void walk(int at, int used, int chains) {
    int n = total_plants;
    if (at == pair_count) {
        long long term = n % MOD * fact[n - used - 1] % MOD * ((1LL << chains) % MOD) % MOD;
        total = (total + (used % 2 ? MOD - term : term)) % MOD;
        return;
    }
    walk(at + 1, used, chains);
    int u = bad[at][0], v = bad[at][1];
    if (degree[u] == 2 || degree[v] == 2) return;
    int a = root(u), b = root(v);
    if (a == b) {
        if (group[a] == n) total = (total + (n % 2 == 0 ? 2LL * n : MOD - 2LL * n)) % MOD;
        return;
    }
    if (group[a] < group[b]) {
        int t = a;
        a = b;
        b = t;
    }
    int joined = chains + 1 - (degree[u] > 0) - (degree[v] > 0);
    boss[b] = a;
    group[a] += group[b];
    degree[u]++;
    degree[v]++;
    walk(at + 1, used + 1, joined);
    degree[u]--;
    degree[v]--;
    group[a] -= group[b];
    boss[b] = b;
}

long long count_rings(int n, int m, int pairs[][2]) {
    total_plants = n;
    pair_count = m;
    bad = pairs;
    total = 0;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    for (int i = 0; i <= n; i++) {
        degree[i] = 0;
        boss[i] = i;
        group[i] = 1;
    }
    walk(0, 0, 0);
    return total;
}

int main(void) {
    static int pairs[20][2];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &pairs[i][0], &pairs[i][1]);
    printf("%lld\n", count_rings(n, m, pairs));
    return 0;
}
