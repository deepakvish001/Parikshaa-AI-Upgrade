#include <bits/stdc++.h>
using namespace std;

long long totalDifference(int n, int m, const vector<int>& w, const vector<int>& kit) {
    long long total = 0;
    for (int b = 0; b < m; b++) {
        long long c = 0;
        for (int x : kit) c += (x >> b) & 1;
        total += w[b] * c * (n - c);  // viz: bit
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(m), kit(n);
    for (int& x : w) cin >> x;
    for (int& x : kit) cin >> x;
    cout << totalDifference(n, m, w, kit) << '\n';
    return 0;
}
