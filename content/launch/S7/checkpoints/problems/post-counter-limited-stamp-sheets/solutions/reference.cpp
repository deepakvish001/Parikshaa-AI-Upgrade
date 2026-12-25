#include <bits/stdc++.h>
using namespace std;

long long countPostage(int s, const vector<int>& value, const vector<int>& stock) {
    const long long mod = 1000000007;
    vector<long long> ways(s + 1, 0);
    ways[0] = 1;
    for (size_t i = 0; i < value.size(); i++) {
        long long v = value[i], width = (stock[i] + 1LL) * v;
        vector<long long> run = ways;
        for (long long total = v; total <= s; total++) run[total] = (run[total] + run[total - v]) % mod;
        for (long long total = s; total >= 0; total--) {
            long long out = total >= width ? run[total - width] : 0;
            ways[total] = (run[total] - out + mod) % mod;
        }
        ways[0] = 1;  // viz: kind
    }
    return ways[s];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    cin >> n >> s;
    vector<int> value(n), stock(n);
    for (int i = 0; i < n; i++) cin >> value[i] >> stock[i];
    cout << countPostage(s, value, stock) << '\n';
    return 0;
}
