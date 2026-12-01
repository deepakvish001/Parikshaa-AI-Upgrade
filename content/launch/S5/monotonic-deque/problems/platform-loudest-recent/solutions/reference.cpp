#include <bits/stdc++.h>
using namespace std;

// Announcement i happens at t[i] = g[0] + ... + g[i]. For each i, the loudest j <= i with
// t[i] - t[j] <= w. Deque of indices whose loudness falls from front to back.
vector<int> loudestRecent(const vector<int>& g, const vector<int>& v, long long w) {
    int n = v.size();
    vector<long long> t(n);
    long long now = 0;
    for (int i = 0; i < n; i++) {
        now += g[i];
        t[i] = now;
    }
    vector<int> dq(n);  // int[] deque: dq[head .. tail - 1]
    int head = 0, tail = 0;
    vector<int> res;
    res.reserve(n);
    for (int i = 0; i < n; i++) {
        while (tail > head && v[dq[tail - 1]] <= v[i]) tail--;  // older and not louder: useless
        dq[tail++] = i;
        while (t[i] - t[dq[head]] > w) head++;  // more than w seconds ago; may remove many at once
        int top = v[dq[head]];  // viz: answer
        res.push_back(top);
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
