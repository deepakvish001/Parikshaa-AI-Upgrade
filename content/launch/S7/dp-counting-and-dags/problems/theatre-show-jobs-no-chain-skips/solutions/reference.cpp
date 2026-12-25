#include <bits/stdc++.h>
using namespace std;

// job i takes d[i - 1] days; b[j] waits for a[j]. Return the jobs on every longest chain, increasing.
vector<int> mustJobs(const vector<int>& d, const vector<int>& a, const vector<int>& b) {
    int n = d.size();
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (size_t i = 0; i < a.size(); i++) {
        out[a[i]].push_back(b[i]);
        waiting[b[i]]++;
    }
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order.push_back(u);
    vector<long long> start(n + 1, 0), tail(n + 1, 0);
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        for (int v : out[u]) {
            start[v] = std::max(start[v], start[u] + d[u - 1]);
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    long long longest = 0;
    for (int at = n - 1; at >= 0; at--) {
        int u = order[at];
        for (int v : out[u]) tail[u] = std::max(tail[u], tail[v]);
        tail[u] += d[u - 1];
        longest = std::max(longest, start[u] + tail[u]);
    }
    vector<pair<long long, int>> critical;
    for (int u = 1; u <= n; u++)
        if (start[u] + tail[u] == longest) critical.push_back({start[u], u});
    std::sort(critical.begin(), critical.end());
    vector<int> found;
    long long reach = 0;
    for (size_t i = 0; i < critical.size(); i++) {
        int u = critical[i].second;
        long long end = start[u] + d[u - 1];
        long long later = i + 1 < critical.size() ? critical[i + 1].first : longest;
        if (reach <= start[u] && end <= later) found.push_back(u);  // viz: check
        reach = std::max(reach, end);
    }
    std::sort(found.begin(), found.end());
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> d(n), a(m), b(m);
    for (int& v : d) cin >> v;
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    vector<int> found = mustJobs(d, a, b);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
    cout << '\n';
    return 0;
}
