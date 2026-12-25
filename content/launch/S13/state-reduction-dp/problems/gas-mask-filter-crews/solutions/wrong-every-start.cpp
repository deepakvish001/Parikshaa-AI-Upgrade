#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    long long setup;
    scanf("%d %d %lld", &n, &k, &setup);
    vector<long long> price(k + 1), cost(n + 1, 0);
    for (auto& x : price) scanf("%lld", &x);
    vector<int> gas(n + 1), bits(1 << k, 0);
    for (int i = 1; i <= n; i++) scanf("%d", &gas[i]);
    for (int s = 1; s < 1 << k; s++) bits[s] = bits[s >> 1] + (s & 1);
    for (int i = 1; i <= n; i++) {
        long long best = LLONG_MAX;
        int have = 0;
        for (int j = i - 1; j >= 0; j--) {
            have |= gas[j + 1];
            best = min(best, cost[j] + price[bits[have]] * (i - j));
        }
        cost[i] = best + setup;
    }
    printf("%lld\n", cost[n]);
}
