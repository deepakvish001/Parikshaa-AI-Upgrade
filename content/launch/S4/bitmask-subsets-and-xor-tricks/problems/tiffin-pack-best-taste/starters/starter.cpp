#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> w(n), t(n);   // dish i is bit i of a mask
    for (int i = 0; i < n; i++) cin >> w[i] >> t[i];
    // TODO: prepare what you need from all 2^n packs here
    string out;
    while (q--) {
        long long cap;
        cin >> cap;
        long long ans = 0;   // TODO: the best taste of a pack with weight <= cap
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
