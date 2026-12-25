#include <bits/stdc++.h>
using namespace std;

static int parentOf[30005];
static int root(int t) {
    while (parentOf[t] != t) t = parentOf[t] = parentOf[parentOf[t]];
    return t;
}
// a[0] belongs to village 1. Return the smallest total cost, or -1.
long long cableCost(int n, int k, const vector<int>& a, const vector<int>& x, const vector<int>& y) {
    vector<pair<int, int>> order(n);
    for (int t = 1; t <= n; t++) order[t - 1] = {a[t - 1], t}, parentOf[t] = t;
    sort(order.begin(), order.end());
    vector<vector<int>> blocked(n + 1);
    for (int t = 0; t < k; t++) {
        blocked[x[t]].push_back(y[t]);
        blocked[y[t]].push_back(x[t]);
    }
    vector<int> comp(n), jump(n), mark(n + 1, 0), mate(n + 1);
    vector<long long> best(n + 1);
    long long total = 0;
    int left = n - 1;
    while (left > 0) {
        for (int p = 0; p < n; p++) comp[p] = root(order[p].second);
        jump[n - 1] = n;
        for (int p = n - 2; p >= 0; p--) jump[p] = comp[p + 1] != comp[p] ? p + 1 : jump[p + 1];
        fill(best.begin(), best.end(), LLONG_MAX);
        for (int p = 0; p < n; p++) {
            int t = order[p].second, g = comp[p];
            for (int other : blocked[t]) mark[other] = t;
            int j = 0;
            while (j < n) {
                if (comp[j] == g) j = jump[j];
                else if (mark[order[j].second] == t) j++;
                else {
                    long long cost = (long long)order[p].first + order[j].first;
                    if (cost < best[g]) best[g] = cost, mate[g] = order[j].second;
                    break;
                }
            }
            for (int other : blocked[t]) mark[other] = 0;
        }
        bool joined = false;
        for (int g = 1; g <= n; g++) {
            if (best[g] == LLONG_MAX) continue;
            int r = root(g), s = root(mate[g]);
            if (r != s) {
                parentOf[r] = s;
                total += best[g];  // viz: join
                left--;
                joined = true;
            }
        }
        if (!joined) return -1;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n), x(k), y(k);
    for (int& t : a) cin >> t;
    for (int i = 0; i < k; i++) cin >> x[i] >> y[i];
    cout << cableCost(n, k, a, x, y) << '\n';
    return 0;
}
