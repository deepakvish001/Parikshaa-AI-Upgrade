#include <bits/stdc++.h>
using namespace std;

// Return the number of runs whose total mod m equals the remainder of one of their crates.
long long fairLots(int m, const vector<int>& a) {
    vector<long long> seen(m, 0);
    seen[0] = 1;
    vector<vector<long long>> saved(m, vector<long long>(m, 0));
    int here = 0;
    long long total = 0;
    for (int weight : a) {
        int v = weight % m;
        saved[v] = seen;
        here = (here + v) % m;
        for (int u = 0; u < m; u++) total += saved[u][(here - u + m) % m];  // viz: end
        seen[here]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << fairLots(m, a) << '\n';
    return 0;
}
