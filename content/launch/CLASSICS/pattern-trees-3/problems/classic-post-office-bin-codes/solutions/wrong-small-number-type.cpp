#include <bits/stdc++.h>
using namespace std;

// Vectors are indexed by bin, 1..n; bin 1 is the top. Return the sum modulo 1000000007.
long long codeTotal(int n, const vector<int>& digit, const vector<int>& left, const vector<int>& right) {
    const long long mod = 1000000007;
    long long total = 0;
    vector<pair<int, long long>> todo = {{1, 0}};
    while (!todo.empty()) {
        auto [node, before] = todo.back();
        todo.pop_back();
        int value = (int)((int)before * 10u + digit[node]) % (int)mod;  // viz: visit
        if (!left[node] && !right[node]) total = (total + value) % mod;  // viz: end
        if (right[node]) todo.push_back({right[node], value});
        if (left[node]) todo.push_back({left[node], value});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> digit(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> digit[i];
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << codeTotal(n, digit, left, right) << '\n';
    return 0;
}
