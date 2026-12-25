#include <bits/stdc++.h>
using namespace std;

// pairs holds {a, b}. Return {student, count}.
pair<int, int> whoMoves(int n, const vector<pair<int, int>>& pairs) {
    vector<int> degree(n + 1, 0), alone(n + 1, 0);
    for (auto [a, b] : pairs) {
        degree[a]++;
        degree[b]++;
    }
    for (auto [a, b] : pairs) {
        alone[a] += degree[b] == 1;  // viz: left
        alone[b] += degree[a] == 1;
    }
    int best = 1;
    for (int v = 2; v <= n; v++)
        if (degree[v] > degree[best]) best = v;
    return {best, alone[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& [a, b] : pairs) cin >> a >> b;
    auto [student, total] = whoMoves(n, pairs);
    cout << student << ' ' << total << '\n';
    return 0;
}
