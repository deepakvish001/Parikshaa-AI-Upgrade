#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

vector<long long> expectedChecks(const vector<array<int, 3>>& levels, const vector<pair<int, int>>& queries) {
    vector<long long> inverse(101, 1);
    for (int v = 2; v <= 100; v++) inverse[v] = (M - (M / v) * inverse[M % v] % M) % M;
    vector<long long> total(1, 0);
    long long last = 0;
    for (auto [a, b, c] : levels) {
        last = (100 + b * last + c * (long long)(total.size() - 1)) % M * inverse[a] % M;
        total.push_back((total.back() + last) % M);  // viz: step
    }
    vector<long long> answer;
    for (auto [s, t] : queries) answer.push_back((total[t] - total[s] + M) % M);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> levels(n);
    for (auto& [a, b, c] : levels) cin >> a >> b >> c;
    vector<pair<int, int>> queries(q);
    for (auto& [s, t] : queries) cin >> s >> t;
    for (long long v : expectedChecks(levels, queries)) cout << v << '\n';
    return 0;
}
