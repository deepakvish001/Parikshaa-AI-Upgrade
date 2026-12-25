#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r, j, s}, cooks numbered from 1. Return {a, b} per query, {-1, 0} for an impossible taste.
vector<pair<long long, long long>> whoCooked(const vector<int>& w, const vector<int>& p, const vector<array<int, 4>>& queries) {
    int n = w.size();
    vector<long long> salty(n + 1, 0), fine(n + 1, 0);
    for (int i = 0; i < n; i++) {
        salty[i + 1] = salty[i] + (long long)w[i] * p[i];
        fine[i + 1] = fine[i] + (long long)w[i] * (100 - p[i]);
    }
    vector<pair<long long, long long>> out;
    for (const auto& [l, r, j, s] : queries) {
        const vector<long long>& pre = s == 1 ? salty : fine;
        long long total = pre[r] - pre[l - 1];  // viz: ask
        if (total == 0) {
            out.push_back({-1, 0});
            continue;
        }
        long long own = pre[j] - pre[j - 1];
        long long g = __gcd(own, total);
        out.push_back({own / g, total / g});
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> w(n), p(n);
    for (int& x : w) cin >> x;
    for (int& x : p) cin >> x;
    vector<array<int, 4>> queries(q);
    for (auto& query : queries)
        for (int& x : query) cin >> x;
    for (const auto& [a, b] : whoCooked(w, p, queries)) {
        if (a < 0) cout << -1 << '\n';
        else cout << a << ' ' << b << '\n';
    }
    return 0;
}
