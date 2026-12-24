#include <bits/stdc++.h>
using namespace std;

pair<int, int> busiestRow(int n, const vector<int>& parent) {
    vector<int> row(n + 1, 0), tally(n, 0);
    vector<char> hasChild(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        row[i] = row[parent[i]] + 1;
        hasChild[parent[i]] = 1;
    }
    for (int i = 1; i <= n; i++) {
        if (!hasChild[i]) tally[row[i]]++;  // viz: leaf
    }
    int best = 0;
    for (int r = 1; r < n; r++) {
        if (tally[r] >= tally[best]) best = r;
    }
    return {best, tally[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [r, c] = busiestRow(n, parent);
    cout << r << ' ' << c << '\n';
    return 0;
}
