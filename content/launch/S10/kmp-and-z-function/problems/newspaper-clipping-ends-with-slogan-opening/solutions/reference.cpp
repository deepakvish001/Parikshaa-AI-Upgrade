#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return one length for each.
vector<int> clippingOpenings(const string& p, const string& t, const vector<pair<int, int>>& queries) {
    int m = p.size();
    vector<int> pi(m + 1, 0);
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && p[i] != p[k]) k = pi[k];
        if (p[i] == p[k]) k++;
        pi[i + 1] = k;
    }
    vector<int> state;
    k = 0;
    for (char ch : t) {
        if (k == m) k = pi[k];
        while (k > 0 && ch != p[k]) k = pi[k];
        if (ch == p[k]) k++;
        state.push_back(k);
    }
    vector<int> out;
    for (auto [l, r] : queries) {
        int lim = r - l + 1;
        k = state[r - 1];  // viz: ask
        while (k > lim) {
            int d = k - pi[k];
            if (2 * d <= k) {
                int low = d + k % d;
                if (lim >= low) k -= (k - lim + d - 1) / d * d;
                else k = pi[low];
            } else {
                k = pi[k];
            }
        }
        out.push_back(k);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string p, t;
    int q;
    cin >> p >> t >> q;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : clippingOpenings(p, t, queries)) cout << x << ' ';
    cout << '\n';
    return 0;
}
