#include <bits/stdc++.h>
using namespace std;

// Junctions 1..n, junction 1 is on top, 0 means no junction. Return the largest width.
long long widestRow(int n, const vector<int>& left, const vector<int>& right) {
    vector<pair<int, long long>> level = {{1, 0}}, below;
    long long best = 0;
    while (!level.empty()) {
        long long first = level.front().second;
        long long width = level.back().second - first + 1;
        best = std::max(best, width);  // viz: row
        below.clear();
        for (auto [x, p] : level) {
            p -= first;
            if (left[x]) below.push_back({left[x], 2 * p});
            if (right[x]) below.push_back({right[x], 2 * p + 1});
        }
        level.swap(below);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) cin >> left[i] >> right[i];
    cout << widestRow(n, left, right) << '\n';
    return 0;
}
