#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long pairs = 0;
    // TODO: count the pairs i < j with (a[i] ^ a[j]) == x
    cout << pairs << "\n";
    return 0;
}
