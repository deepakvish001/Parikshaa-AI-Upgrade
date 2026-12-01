#include <bits/stdc++.h>
using namespace std;

vector<int> loudestRecent(const vector<int>& g, const vector<int>& v, long long w) {
    int n = v.size();
    vector<long long> t(n);
    long long now = 0;
    for (int i = 0; i < n; i++) {
        now += g[i];
        t[i] = now;
    }
    deque<int> dq;
    vector<int> res;
    for (int i = 0; i < n; i++) {
        while (!dq.empty() && v[dq.back()] <= v[i]) dq.pop_back();
        dq.push_back(i);
        // BUG: removes at most one old announcement per step, as in a count window;
        // after a long gap several are too old at once
        if (t[i] - t[dq.front()] > w) dq.pop_front();
        res.push_back(v[dq.front()]);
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
