#include <bits/stdc++.h>
using namespace std;

int countPlans(int n, int g, int p, const vector<int>& needs, const vector<int>& earns) {
    const int mod = 1000000007;
    vector<vector<int>> ways(g + 1, vector<int>(p + 1, 0));
    ways[0][0] = 1;
    for (int k = 0; k < n; k++) {
        int need = needs[k], earn = earns[k];
        for (int w = g; w >= need; w--) {
            const vector<int>& old = ways[w - need];  // viz: take
            for (int q = 0; q <= p; q++) {
                int t = q + earn;
                if (t > p) continue;
                ways[w][t] = (ways[w][t] + old[q]) % mod;
            }
        }
    }
    int total = 0;
    for (int w = 0; w <= g; w++) total = (total + ways[w][p]) % mod;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g, p;
    cin >> n >> g >> p;
    vector<int> needs(n), earns(n);
    for (int& x : needs) cin >> x;
    for (int& x : earns) cin >> x;
    cout << countPlans(n, g, p, needs, earns) << '\n';
    return 0;
}
