#include <bits/stdc++.h>
using namespace std;

// Returns the chosen grades, or an empty list if it is impossible.
vector<long long> bestRow(int k, long long g, const vector<long long>& a) {
    int n = a.size();
    if ((k - 1) * g + 1 > n) return {};
    vector<int> line;
    size_t head = 0;
    long long pushed = 0, low = 0;
    vector<long long> row;
    for (int t = 0; t < k; t++) {
        long long high = n - 1 - (k - 1 - t) * g;
        while (pushed <= high) {
            while (line.size() > head && a[line.back()] < a[pushed]) line.pop_back();
            line.push_back(pushed);
            pushed++;
        }
        while (line[head] < low) head++;
        int at = line[head];
        row.push_back(a[at]);  // viz: pick
        low = at + g;
    }
    return row;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long g;
    cin >> n >> k >> g;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    vector<long long> row = bestRow(k, g, a);
    if (row.empty()) {
        cout << -1 << '\n';
    } else {
        for (size_t i = 0; i < row.size(); i++) cout << row[i] << (i + 1 < row.size() ? ' ' : '\n');
    }
    return 0;
}
