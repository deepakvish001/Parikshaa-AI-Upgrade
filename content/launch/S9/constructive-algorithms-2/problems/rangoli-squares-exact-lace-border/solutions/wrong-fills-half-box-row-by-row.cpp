#include <bits/stdc++.h>
using namespace std;

// Return the squares as {row, column}, or an empty vector when it cannot be done.
vector<pair<int, int>> rangoliShape(int k, int p) {
    int half = p / 2;
    if (p % 2 == 1 || half > k + 1) return {};
    int cols = half - half / 2;
    if (half < 2 || (long long)(half / 2) * cols < k) return {};
    vector<pair<int, int>> cells;
    for (int i = 0; i < k; i++) cells.push_back({i / cols + 1, i % cols + 1});
    return cells;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, p;
    cin >> k >> p;
    auto cells = rangoliShape(k, p);
    if (cells.empty()) {
        cout << "NO\n";
        return 0;
    }
    cout << "YES\n";
    for (auto& cell : cells) cout << cell.first << ' ' << cell.second << '\n';
    return 0;
}
