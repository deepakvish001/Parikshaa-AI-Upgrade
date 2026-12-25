#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one answer per query.
vector<int> shortestRun(const vector<int>& a, int x, const vector<pair<int, int>>& queries) {
    int n = a.size();
    vector<int> last(30, n), end(n), length(n, n + 1);
    for (int i = n - 1; i >= 0; i--) {
        int latest = 0;
        for (int b = 0; b < 30; b++) {
            if (!(x >> b & 1)) continue;
            if (a[i] >> b & 1) last[b] = i;
            latest = std::max(latest, last[b]);
        }
        end[i] = latest;
        if (latest < n) length[i] = latest - i + 1;
    }
    vector<vector<int>> table(1, length);
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& prev = table.back();
        vector<int> row;
        for (int i = 0; i + half < (int)prev.size(); i++) row.push_back(std::min(prev[i], prev[i + half]));
        table.push_back(row);
    }
    vector<int> out;
    for (auto [l, r] : queries) {
        int start = l - 1;
        int stop = upper_bound(end.begin(), end.end(), r - 1) - end.begin();
        int ans = -1;
        if (stop > start) {
            int k = __lg(stop - start);
            ans = std::min(table[k][start], table[k][stop - (1 << k)]);
        }
        out.push_back(ans);  // viz: ans
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, x;
    cin >> n >> q >> x;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int v : shortestRun(a, x, queries)) cout << v << '\n';
    return 0;
}
