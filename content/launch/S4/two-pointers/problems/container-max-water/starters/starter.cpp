#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);   // h[0..n-1]: pole 1 is h[0]
    for (auto& x : h) cin >> x;
    long long best = 0;
    // TODO: find the largest (r - l) * min(h[l], h[r]) over all pairs l < r
    cout << best << '\n';
    return 0;
}
