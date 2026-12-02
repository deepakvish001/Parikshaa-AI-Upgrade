#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    // TODO: prepare what you need from the codes here
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long even = 0, odd = 0;   // TODO: count the stretches inside l..r
        out += to_string(even) + " " + to_string(odd) + "\n";
    }
    cout << out;
    return 0;
}
