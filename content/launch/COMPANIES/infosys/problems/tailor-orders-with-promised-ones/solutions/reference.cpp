#include <bits/stdc++.h>
using namespace std;

pair<int, long long> planOrders(int n, const vector<int>& d, const vector<int>& D, const vector<int>& m) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return D[a] < D[b]; });
    priority_queue<int> freeOnes;
    long long time = 0;
    int accepted = 0;
    for (int i : order) {
        time += d[i];
        accepted++;
        if (!m[i]) freeOnes.push(d[i]);  // viz: take
        while (time > D[i]) {
            if (freeOnes.empty()) return {-1, 0};
            time -= freeOnes.top();      // viz: drop
            freeOnes.pop();
            accepted--;
        }
    }
    return {accepted, time};
}

int main() {
    int n;
    cin >> n;
    vector<int> d(n), D(n), m(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> D[i] >> m[i];
    auto ans = planOrders(n, d, D, m);
    if (ans.first < 0) cout << -1 << endl;
    else cout << ans.first << " " << ans.second << endl;
    return 0;
}
