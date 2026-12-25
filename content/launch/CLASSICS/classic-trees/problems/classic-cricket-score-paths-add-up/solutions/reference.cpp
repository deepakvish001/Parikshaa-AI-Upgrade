#include <bits/stdc++.h>
using namespace std;

// Vectors use places 1..n. Return the number of downward paths with total k.
long long countPaths(const vector<int>& val, const vector<int>& lc, const vector<int>& rc, long long k) {
    unordered_map<long long, int> seen;
    seen[0] = 1;
    long long found = 0;
    vector<pair<int, long long>> st{{1, 0}};
    while (!st.empty()) {
        int v = st.back().first;
        long long s = st.back().second;
        st.pop_back();
        if (v < 0) {
            seen[s]--;
            continue;
        }
        s += val[v];
        auto it = seen.find(s - k);
        found += it == seen.end() ? 0 : it->second;  // viz: visit
        seen[s]++;
        st.push_back({-v, s});
        if (rc[v]) st.push_back({rc[v], s});
        if (lc[v]) st.push_back({lc[v], s});
    }
    return found;
}

int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<int> val(n + 1), lc(n + 1), rc(n + 1);
    for (int i = 1; i <= n; i++) cin >> val[i] >> lc[i] >> rc[i];
    cout << countPaths(val, lc, rc, k) << '\n';
    return 0;
}
