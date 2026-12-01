#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> p(n), d(m);
    for (auto& v : p) cin >> v;
    for (auto& v : d) cin >> v;
    // TODO: print the price of the k-th cheapest combo and how many combos cost exactly that
    cout << 0 << ' ' << 0 << '\n';
    return 0;
}
