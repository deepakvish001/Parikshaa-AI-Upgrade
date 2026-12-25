#include <bits/stdc++.h>
using namespace std;

struct Choice {
    int count;
    long long x, y;
};
static vector<Choice> choicesOf(int from, int to, const vector<long long>& f, const vector<long long>& r) {
    vector<Choice> found = {{0, 0, 0}};
    for (int i = from; i < to; i++) {
        size_t m = found.size();
        for (size_t j = 0; j < m; j++) {
            Choice c = found[j];
            found.push_back({c.count + 1, c.x + f[i], c.y});
            found[j].y += r[i];  // viz: member
        }
    }
    return found;
}
// f[i], r[i] for members 0..n-1. Return the largest possible smaller strength with exactly k in finance.
long long weakerCommittee(int n, int k, const vector<long long>& f, const vector<long long>& r) {
    int half = n / 2;
    vector<vector<array<long long, 3>>> groups(n + 1);
    for (const Choice& c : choicesOf(half, n, f, r)) groups[c.count].push_back({c.x - c.y, c.x, c.y});
    vector<vector<long long>> prefix(n + 1), suffix(n + 1);
    for (int c = 0; c <= n; c++) {
        auto& g = groups[c];
        sort(g.begin(), g.end());
        prefix[c].assign(g.size() + 1, -1);
        suffix[c].assign(g.size() + 1, -1);
        for (size_t j = 0; j < g.size(); j++) prefix[c][j + 1] = max(prefix[c][j], g[j][1]);
        for (size_t j = g.size(); j-- > 0;) suffix[c][j] = max(suffix[c][j + 1], g[j][2]);
    }
    long long best = 0;
    for (const Choice& c : choicesOf(0, half, f, r)) {
        int need = k - c.count;
        if (need < 0) continue;
        if (need > 0 && groups[need - 1].size() > 0) {
            for (auto& e : groups[need - 1]) best = max(best, min(c.x + e[1], c.y + e[2]));
        }
        if (need > n || groups[need].empty()) continue;
        const auto& g = groups[need];
        long long t = c.y - c.x;
        size_t j = upper_bound(g.begin(), g.end(), t, [](long long v, const array<long long, 3>& e) { return v < e[0]; }) - g.begin();
        if (j > 0) best = max(best, c.x + prefix[need][j]);
        if (j < g.size()) best = max(best, c.y + suffix[need][j]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> f(n), r(n);
    for (int i = 0; i < n; i++) cin >> f[i] >> r[i];
    cout << weakerCommittee(n, k, f, r) << '\n';
    return 0;
}
