#include <bits/stdc++.h>
using namespace std;

// p[i] is the crate number (from 1) on top of crate i (index from 0), or 0.
// Return the smallest possible largest delay.
long long worstDelay(const vector<int>& p, const vector<int>& t, const vector<int>& d) {
    int n = t.size();
    vector<long long> due(d.begin(), d.end());
    for (int i = n - 1; i >= 0; i--)
        if (p[i]) due[p[i] - 1] = min(due[p[i] - 1], due[i] - t[i]);  // viz: pull
    vector<pair<long long, int>> order;
    for (int i = 0; i < n; i++) order.push_back({due[i], i});
    sort(order.begin(), order.end());
    int time = 0;
    long long worst = 0;
    for (auto& [key, i] : order) {
        time += t[i];
        worst = max<long long>(worst, time - d[i]);  // viz: sort
    }
    return worst;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), t(n), d(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> t[i] >> d[i];
    cout << worstDelay(p, t, d) << '\n';
    return 0;
}
