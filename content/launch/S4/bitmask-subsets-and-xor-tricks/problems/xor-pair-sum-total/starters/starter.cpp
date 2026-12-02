#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long total = 0;
    // TODO: the sum of a[i] ^ a[j] over all pairs i < j
    cout << total << '\n';
    return 0;
}
