#include <bits/stdc++.h>
using namespace std;

// corridor i joins a[i] and b[i] with length w[i]. Return the number of partner pairs.
int mutualPairs(int n, const vector<int>& a, const vector<int>& b, const vector<int>& w) {
    vector<pair<int, int>> best(n + 1, {2000000000, 0});
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i], d = w[i];
        best[u] = min(best[u], make_pair(d, v));
        best[v] = min(best[v], make_pair(d, u));  // viz: offer
    }
    int pairs = 0;
    for (int u = 1; u <= n; u++) {
        int v = best[u].second;
        if (v > u && best[v].second == u) pairs++;
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m), w(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> w[i];
    cout << mutualPairs(n, a, b, w) << '\n';
    return 0;
}
