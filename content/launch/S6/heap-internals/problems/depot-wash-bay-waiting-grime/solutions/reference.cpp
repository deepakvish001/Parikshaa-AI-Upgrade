#include <bits/stdc++.h>
using namespace std;

// Return the bus taken at every event with g = 0 (0 if none waits).
vector<int> washOrder(const vector<int>& t, const vector<int>& g) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> waiting;
    int buses = 0;
    vector<int> washed;
    for (size_t i = 0; i < t.size(); i++) {
        if (g[i] > 0) {
            waiting.push({t[i] - g[i], ++buses});  // viz: in
        } else if (!waiting.empty()) {
            washed.push_back(waiting.top().second);  // viz: wash
            waiting.pop();
        } else {
            washed.push_back(0);  // viz: none
        }
    }
    return washed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> t(q), g(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> g[i];
    for (int bus : washOrder(t, g)) cout << bus << ' ';
    cout << '\n';
    return 0;
}
