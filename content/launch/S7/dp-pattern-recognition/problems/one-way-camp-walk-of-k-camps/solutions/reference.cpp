#include <bits/stdc++.h>
using namespace std;

int bestTrek(int k, const vector<int>& v, const vector<int>& p, const vector<int>& w) {
    int n = v.size();
    const int NEG = -1000000000;
    vector<vector<int>> shut(n), opened(n);
    for (int i = 0; i < n; i++) shut[i] = opened[i] = {NEG, v[i]};
    for (int c = n - 1; c > 0; c--) {
        int u = p[c], d = w[c];
        int la = shut[u].size(), lb = shut[c].size();
        int size = min(la + lb - 2, k);
        vector<int> na = shut[u], no = opened[u];
        na.resize(size + 1, NEG);
        no.resize(size + 1, NEG);
        for (int i = 1; i < la; i++) {
            for (int j = 1; j < lb && i + j <= size; j++) {
                na[i + j] = max(na[i + j], shut[u][i] + shut[c][j] - 2 * d);
                no[i + j] = max({no[i + j], opened[u][i] + shut[c][j] - 2 * d, shut[u][i] + opened[c][j] - d});
            }
            int here = i;  // viz: merge
            (void)here;
        }
        shut[u] = na;
        opened[u] = no;
        vector<int>().swap(shut[c]);
        vector<int>().swap(opened[c]);
    }
    return opened[0][k];
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> v(n), p(n, 0), w(n, 0);
    for (int& x : v) cin >> x;
    for (int i = 1; i < n; i++) {
        cin >> p[i] >> w[i];
        p[i]--;
    }
    cout << bestTrek(k, v, p, w) << '\n';
    return 0;
}
