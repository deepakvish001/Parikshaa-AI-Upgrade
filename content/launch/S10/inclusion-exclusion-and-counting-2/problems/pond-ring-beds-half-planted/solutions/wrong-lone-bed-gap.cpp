#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long countPlantings(int n, int k, vector<pair<int, int>> beds) {
    long long other = k - 1;
    if (beds.empty()) return (power(other, n) + (n % 2 == 0 ? other : MOD - other)) % MOD;
    sort(beds.begin(), beds.end());
    long long share = power(k, MOD - 2), total = 1;
    int m = beds.size();
    for (int i = 0; i < m; i++) {
        auto [p, c] = beds[i];
        auto [q, d] = beds[(i + 1) % m];
        long long gap = q > p ? q - p - 1 : n - p + q - 1;
if (m == 1) gap = n - 2;
        long long sign = (gap + 1) % 2 == 0 ? 1 : -1;
        long long extra = c == d ? sign * other : -sign;
        long long ways = (power(other, gap + 1) + extra + MOD) % MOD * share % MOD;
        total = total * ways % MOD;  // viz: gap
    }
    return total;
}

int main() {
    int n, k, m;
    cin >> n >> k >> m;
    vector<pair<int, int>> beds(m);
    for (auto& b : beds) cin >> b.first >> b.second;
    cout << countPlantings(n, k, beds) << '\n';
    return 0;
}
