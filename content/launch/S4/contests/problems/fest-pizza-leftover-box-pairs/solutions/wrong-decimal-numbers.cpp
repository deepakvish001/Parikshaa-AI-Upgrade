#include <bits/stdc++.h>
using namespace std;

// Box i holds p[i] of q[i] slices. Return the number of pairs that make one pizza.
long long wholePairs(int n, const vector<int>& p, const vector<int>& q) {
    map<double, int> seen;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int g = __gcd(p[i], q[i]);
        int a = p[i] / g, b = q[i] / g;
        auto it = seen.find(1.0 - (double)a / b);
        int found = it == seen.end() ? 0 : it->second;
        total += found;  // viz: box
        seen[(double)a / b]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), q(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> q[i];
    cout << wholePairs(n, p, q) << '\n';
    return 0;
}
