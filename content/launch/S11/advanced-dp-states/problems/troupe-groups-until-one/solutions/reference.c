#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int total_actors, cnt[41];
static unsigned long long salt[41], keys[1 << 18];
static double values[1 << 18];
static double solve(int groups, unsigned long long key) {
    if (groups == 1) return 0.0;
    unsigned int slot = (unsigned int)(key >> 46);
    while (keys[slot] != 0 && keys[slot] != key) slot = (slot + 1) & ((1 << 18) - 1);
    if (keys[slot] == key) return values[slot];
    int n = total_actors, useful = n * n;
    for (int s = 1; s <= n; s++) useful -= cnt[s] * s * s;
    useful /= 2;
    double later = 0.0;
    for (int x = 1; x <= n; x++) {
        if (!cnt[x]) continue;
        for (int y = x; x + y <= n; y++) {
            long long ways = x == y ? cnt[x] * (cnt[x] - 1) / 2 : cnt[x] * cnt[y];
            if (!ways) continue;
            cnt[x]--, cnt[y]--, cnt[x + y]++;
            later += (double)(ways * x * y) * solve(groups - 1, key - salt[x] - salt[y] + salt[x + y]);
            cnt[x]++, cnt[y]++, cnt[x + y]--;
        }
    }
    double result = (n * (n - 1) / 2 + later) / useful;
    slot = (unsigned int)(key >> 46);
    while (keys[slot] != 0) slot = (slot + 1) & ((1 << 18) - 1);
    keys[slot] = key;
    values[slot] = result;
    return result;
}

double expected_evenings(int k, const int* sizes) {
    unsigned long long x = 88172645463325252ULL, key = 0;
    for (int s = 1; s <= 40; s++) {
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        salt[s] = x;
    }
    for (int i = 0; i < k; i++) total_actors += sizes[i], cnt[sizes[i]]++, key += salt[sizes[i]];
    return solve(k, key);
}

int main(void) {
    int k, sizes[40];
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &sizes[i]);
    printf("%.9f\n", expected_evenings(k, sizes));
    return 0;
}
