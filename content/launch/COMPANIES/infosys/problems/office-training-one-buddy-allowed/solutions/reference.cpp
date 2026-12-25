#include <bits/stdc++.h>
using namespace std;

long long bestBatch(int n, const vector<int>& parent, const vector<long long>& w) {
    vector<long long> out(n + 1, 0), alone(n + 1, 0), gain(n + 1, LLONG_MIN), pairv(n + 1, 0);
    for (int i = 1; i <= n; i++) alone[i] = w[i];
    for (int v = n; v >= 1; v--) {
        if (gain[v] != LLONG_MIN) pairv[v] = alone[v] + gain[v];
        long long best = max({out[v], alone[v], pairv[v]});  // viz: done
        if (v > 1) {
            int p = parent[v];
            out[p] += best;
            alone[p] += out[v];                              // viz: up
            gain[p] = max(gain[p], alone[v] - out[v]);
        }
    }
    return max({out[1], alone[1], pairv[1]});
}

int main() {
    int n;
    cin >> n;
    vector<long long> w(n + 1);
    vector<int> parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << bestBatch(n, parent, w) << endl;
    return 0;
}
