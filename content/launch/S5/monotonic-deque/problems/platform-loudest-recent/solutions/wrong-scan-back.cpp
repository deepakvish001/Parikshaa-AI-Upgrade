#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: for every announcement it walks back while the earlier ones are within w seconds.
vector<int> loudestRecent(const vector<int>& g, const vector<int>& v, long long w) {
    int n = v.size();
    vector<long long> t(n);
    long long now = 0;
    for (int i = 0; i < n; i++) {
        now += g[i];
        t[i] = now;
    }
    vector<int> res(n);
    for (int i = 0; i < n; i++) {
        int best = 0;
        for (int j = i; j >= 0 && t[i] - t[j] <= w; j--) best = max(best, v[j]);
        res[i] = best;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long w;
    cin >> n >> w;
    vector<int> g(n), v(n);
    for (auto& x : g) cin >> x;
    for (auto& x : v) cin >> x;
    vector<int> res = loudestRecent(g, v, w);
    string out;
    for (int x : res) {
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
