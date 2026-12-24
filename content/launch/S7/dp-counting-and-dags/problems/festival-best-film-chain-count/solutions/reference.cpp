#include <bits/stdc++.h>
using namespace std;

// film i has score s[i - 1]; b[j] can follow a[j]. Return {best value, number of plans mod 1000000007}.
pair<long long, long long> bestPlans(const vector<int>& s, const vector<int>& a, const vector<int>& b) {
    const long long mod = 1000000007;
    int n = s.size();
    vector<vector<int>> out(n + 1);
    vector<int> waiting(n + 1, 0), order;
    for (size_t i = 0; i < a.size(); i++) {
        out[a[i]].push_back(b[i]);
        waiting[b[i]]++;
    }
    vector<long long> before(n + 1, 0), ways(n + 1, 1);
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order.push_back(u);
    for (size_t head = 0; head < order.size(); head++) {
        int u = order[head];
        long long total = before[u] + s[u - 1];
        for (int v : out[u]) {
            if (total > before[v]) {
                before[v] = total;
                ways[v] = ways[u];
            } else if (total == before[v]) {
                ways[v] = (ways[v] + ways[u]) % mod;
            }
            if (--waiting[v] == 0) order.push_back(v);  // viz: link
        }
    }
    long long best = LLONG_MIN, count = 0;
    for (int u = 1; u <= n; u++) best = std::max(best, before[u] + s[u - 1]);
    for (int u = 1; u <= n; u++)
        if (before[u] + s[u - 1] == best) count = (count + ways[u]) % mod;
    return {best, count};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n), a(m), b(m);
    for (int& v : s) cin >> v;
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    auto [best, count] = bestPlans(s, a, b);
    cout << best << ' ' << count << '\n';
    return 0;
}
