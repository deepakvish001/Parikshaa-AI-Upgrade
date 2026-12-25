#include <bits/stdc++.h>
using namespace std;

vector<int> meetingJunctions(int n, int q, const vector<int>& par, const vector<int>& w, const vector<int>& v, const vector<int>& u) {
    vector<int> sz(n + 1, 1), tin(n + 1, 0), slot(n + 1, 1), order(n, 1);
    for (int i = n; i > 1; i--) sz[par[i]] += sz[i];
    for (int i = 2; i <= n; i++) {
        tin[i] = slot[par[i]];
        slot[par[i]] += sz[i];
        slot[i] = tin[i] + 1;
        order[tin[i]] = i;
    }
    vector<long long> pref(n + 1, 0);
    for (int t = 0; t < n; t++) pref[t + 1] = pref[t] + w[order[t]];
    vector<vector<int>> up(1, par);
    for (int j = 1; (1 << j) <= n; j++) {
        vector<int> row(n + 1);
        for (int i = 0; i <= n; i++) row[i] = up[j - 1][up[j - 1][i]];
        up.push_back(row);
    }
    vector<int> answers;
    for (int k = 0; k < q; k++) {
        int top = v[k], shut = u[k];
        long long lost = shut ? pref[tin[shut] + sz[shut]] - pref[tin[shut]] : 0;
        long long total = pref[tin[top] + sz[top]] - pref[tin[top]] - lost;
        if (total == 0) {
            answers.push_back(top);
            continue;
        }
        long long target = pref[tin[top]] + total / 2 + 1;
        if (shut && target > pref[tin[shut]]) target += lost;
        int x = order[lower_bound(pref.begin(), pref.end(), target) - pref.begin() - 1];
        auto small = [&](int a) {
            long long held = pref[tin[a] + sz[a]] - pref[tin[a]];
            if (shut && tin[a] <= tin[shut] && tin[shut] < tin[a] + sz[a]) held -= lost;
            return 2 * held <= total;
        };
        if (small(x)) {
            for (int j = (int)up.size() - 1; j >= 0; j--) {
                int a = up[j][x];
                if (a && small(a)) x = a;
            }
            x = par[x];  // viz: climb
        }
        answers.push_back(x);  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> par(n + 1, 0), w(n + 1, 0), v(q), u(q);
    for (int i = 2; i <= n; i++) cin >> par[i];
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int k = 0; k < q; k++) cin >> v[k] >> u[k];
    for (int x : meetingJunctions(n, q, par, w, v, u)) cout << x << '\n';
    return 0;
}
