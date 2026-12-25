#include <bits/stdc++.h>
using namespace std;

// Return {length of the longest good stretch, number of good stretches}.
pair<int, long long> sharedGroups(int n, const vector<int>& a) {
    vector<vector<int>> table = {a};
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& row = table.back();
        vector<int> nextRow(row.size() - half);
        for (size_t i = 0; i < nextRow.size(); i++) nextRow[i] = __gcd(row[i], row[i + half]);
        table.push_back(nextRow);
    }
    int left = 0, longest = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        int len;
        while (true) {
            len = right - left + 1;
            int k = __lg(len);
            int common = __gcd(table[k][left], table[k][right - (1 << k) + 1]);
            if (common >= len) break;
            left = right;
        }
        total += len;  // viz: grow
        longest = max(longest, len);
    }
    return {longest, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [longest, total] = sharedGroups(n, a);
    cout << longest << ' ' << total << '\n';
    return 0;
}
