#include <bits/stdc++.h>
using namespace std;

static int topOf(vector<int>& root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}

vector<long long> cableCosts(int n, const vector<int>& a, const vector<int>& b, const vector<int>& c, const vector<vector<int>>& days) {
    int m = c.size();
    vector<int> root(n + 1), nxt(n + 1, 0), last(n + 1), gap(n + 1, 0), order(m);
    iota(root.begin(), root.end(), 0);
    iota(last.begin(), last.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return c[i] < c[j]; });
    long long tree = 0;
    for (int j : order) {
        int x = topOf(root, a[j]), y = topOf(root, b[j]);
        if (x == y) continue;
        tree += c[j];
        nxt[last[x]] = y;
        gap[last[x]] = c[j];
        last[x] = last[y];
        root[y] = x;
    }
    vector<int> place(n + 1, 0), line;
    for (int x = topOf(root, 1); x; x = nxt[x]) {
        place[x] = line.size();
        line.push_back(gap[x]);
    }
    vector<vector<int>> table(1, line);
    for (int half = 1; 2 * half <= n; half *= 2) {
        const vector<int>& row = table.back();
        vector<int> next_row(row.size() - half);
        for (size_t i = 0; i < next_row.size(); i++) next_row[i] = std::max(row[i], row[i + half]);
        table.push_back(next_row);
    }
    vector<long long> answers;
    for (const auto& lockers : days) {
        vector<int> spots;
        for (int x : lockers) spots.push_back(place[x]);
        sort(spots.begin(), spots.end());
        long long saved = 0;
        for (size_t i = 1; i < spots.size(); i++) {
            int left = spots[i - 1], right = spots[i];
            int level = __lg(right - left);
            int most = std::max(table[level][left], table[level][right - (1 << level)]);
            saved += most;  // viz: pair
        }
        answers.push_back(tree - saved);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> a(m), b(m), c(m);
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j] >> c[j];
    vector<vector<int>> days(q);
    for (auto& day : days) {
        int k;
        cin >> k;
        day.resize(k);
        for (int& x : day) cin >> x;
    }
    for (long long x : cableCosts(n, a, b, c, days)) cout << x << '\n';
    return 0;
}
