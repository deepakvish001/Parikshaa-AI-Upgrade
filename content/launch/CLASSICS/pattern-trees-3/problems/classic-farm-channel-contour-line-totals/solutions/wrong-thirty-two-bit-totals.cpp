#include <bits/stdc++.h>
using namespace std;

// Pumps are 1..n, pump 1 is the start, 0 means no channel. Return the totals of lines 0, 1, 2, ...
vector<long long> lineTotals(int n, const vector<int>& crates, const vector<int>& left, const vector<int>& right) {
    vector<int> total;
    vector<pair<int, int>> waiting = {{1, 0}};
    while (!waiting.empty()) {
        auto [pump, line] = waiting.back();
        waiting.pop_back();
        if (line == (int)total.size()) total.push_back(0);
        while (pump) {
            total[line] += crates[pump];  // viz: add
            if (left[pump]) waiting.push_back({left[pump], line + 1});
            pump = right[pump];
        }
    }
    return vector<long long>(total.begin(), total.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> crates(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> crates[i] >> left[i] >> right[i];
    vector<long long> total = lineTotals(n, crates, left, right);
    cout << total.size() << '\n';
    for (size_t i = 0; i < total.size(); i++) cout << (i ? " " : "") << total[i];
    cout << '\n';
    return 0;
}
