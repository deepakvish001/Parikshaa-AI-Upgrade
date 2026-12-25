#include <bits/stdc++.h>
using namespace std;

int main() {
    int m, n;
    cin >> m >> n;
    vector<int> b(m);
    for (int& x : b) cin >> x;
    vector<vector<int>> due(m + 1);
    for (int i = 0; i < n; i++) {
        int d, w;
        cin >> d >> w;
        due[d].push_back(w);
    }
    priority_queue<int> can;
    long long income = 0;
    for (int t = m; t >= 1; t--) {
        for (int w : due[t]) can.push(w);
        if (!can.empty()) {
            income += can.top() + b[t - 1];
            can.pop();
        }
    }
    cout << income << '\n';
}
