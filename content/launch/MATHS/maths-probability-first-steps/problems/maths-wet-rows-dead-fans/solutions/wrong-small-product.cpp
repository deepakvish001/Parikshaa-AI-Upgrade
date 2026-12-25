#include <bits/stdc++.h>
using namespace std;

// Return {p, q}: the probability that a random bench is good.
pair<long long, long long> goodBench(int R, int C, const vector<int>& wet, const vector<int>& dead) {
    set<int> badRows, badColumns;
    for (int row : wet) {
        badRows.insert(row);  // viz: row
    }
    for (int column : dead) {
        badColumns.insert(column);  // viz: column
    }
    long long good = (long long)(R - (int)badRows.size()) * (C - (int)badColumns.size());
    long long total = (int)((unsigned)R * (unsigned)C);
    long long g = __gcd(good, total);
    return {good / g, total / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int R, C, m, k;
    cin >> R >> C >> m >> k;
    vector<int> wet(m), dead(k);
    for (int& v : wet) cin >> v;
    for (int& v : dead) cin >> v;
    auto [p, q] = goodBench(R, C, wet, dead);
    cout << p << ' ' << q << '\n';
    return 0;
}
