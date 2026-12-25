#include <bits/stdc++.h>
using namespace std;

// pairs holds the pairs (a, b). Return the number of balanced trios.
long long sameTrios(int n, const vector<pair<int, int>>& pairs) {
    vector<int> degree(n + 1, 0);
    for (auto [a, b] : pairs) {
        degree[a]++;
        degree[b]++;
    }
    long long corners = 0;
    for (int v = 1; v <= n; v++) {
        corners += (long long)degree[v] * (n - 1 - degree[v]);  // viz: add
    }
    return (long long)n * (n - 1) * (n - 2) / 6 - corners / 2;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << sameTrios(n, pairs) << '\n';
    return 0;
}
