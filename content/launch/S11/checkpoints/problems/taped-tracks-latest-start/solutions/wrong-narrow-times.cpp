#include <bits/stdc++.h>
using namespace std;

// p, w, d are indexed by place 2..n. Return the latest start, or -1.
long long latestStart(int n, const vector<int>& p, const vector<int>& w, const vector<long long>& d) {
    vector<vector<pair<long long, int>>> kids(n + 1);
    vector<long long> tour(n + 1, 0), latest(n + 1, 0);
    for (int v = n; v >= 1; v--) {
        long long limit = v > 1 ? d[v] : 1000000000000000000LL, used = 0;
        sort(kids[v].begin(), kids[v].end());
        for (auto& kid : kids[v]) {
            int c = kid.second;
            limit = std::min(limit, latest[c] - w[c] - used);
            used = (int)(used + tour[c] + 2LL * w[c]);
        }
        latest[v] = limit, tour[v] = used;  // viz: place
        if (v > 1) kids[p[v]].push_back({limit + w[v] + used, v});
    }
    return std::max(latest[1], -1LL);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0), w(n + 1, 0);
    vector<long long> d(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> p[i] >> w[i] >> d[i];
    cout << latestStart(n, p, w, d) << '\n';
    return 0;
}
