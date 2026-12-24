#include <bits/stdc++.h>
using namespace std;

// job i takes d[i - 1] days; job b[j] waits for job a[j]. Return the days needed for all jobs.
long long finishDay(const vector<int>& d, const vector<int>& a, const vector<int>& b) {
    int n = d.size();
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0);
    for (size_t i = 0; i < a.size(); i++) {
        out[a[i]].push_back(b[i]);
        waiting[b[i]]++;
    }
    vector<long long> start(n + 1, 0);
    vector<int> order;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order.push_back(u);
    long long best = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        long long end = start[u] + d[u - 1];
        best = std::max(best, end);  // viz: done
        for (int v : out[u]) {
            start[v] = std::max(start[v], end);
            if (--waiting[v] == 0) order.push_back(v);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> d(n), a(m), b(m);
    for (int& v : d) cin >> v;
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    cout << finishDay(d, a, b) << '\n';
    return 0;
}
