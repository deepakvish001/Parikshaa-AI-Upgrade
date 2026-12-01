#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);   // the seed weights
    for (auto &x : a) cin >> x;
    long long best = 0;
    // TODO: the widest gap between neighbouring weights in sorted order
    cout << best << '\n';
    return 0;
}
