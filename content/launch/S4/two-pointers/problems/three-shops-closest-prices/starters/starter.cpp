#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<long long> a(n), b(m), c(p);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    for (auto& v : c) cin >> v;
    long long best = 0, x = 0, y = 0, z = 0;   // TODO: the smallest gap and the chosen prices
    cout << best << '\n' << x << ' ' << y << ' ' << z << '\n';
    return 0;
}
