#include <bits/stdc++.h>
using namespace std;

// b[t - 1] is the grant of day t; group i has last day d[i] and pays w[i]. Return the income.
long long bestSeason(int m, const vector<int>& b, const vector<int>& d, const vector<int>& w) {
    vector<vector<int>> due(m + 1);
    for (size_t i = 0; i < d.size(); i++) due[d[i]].push_back(w[i]);
    long long income = 0;
    priority_queue<int, vector<int>, greater<int>> groups, days;
    for (int t = 1; t <= m; t++) {
        for (int pay : due[t]) {
            groups.push(pay);
            income += pay;
            if ((int)groups.size() > t) {
                income -= groups.top();
                groups.pop();
            }
        }
    }
    size_t able = 0;  // groups that can come on day t or later
    for (int t = m; t >= 1; t--) {
        able += due[t].size();
        days.push(b[t - 1]);
        income += b[t - 1];
        if (days.size() > able) {  // viz: day
            income -= days.top();
            days.pop();
        }
    }
    return income;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> b(m), d(n), w(n);
    for (int& x : b) cin >> x;
    for (int i = 0; i < n; i++) cin >> d[i] >> w[i];
    cout << bestSeason(m, b, d, w) << '\n';
    return 0;
}
