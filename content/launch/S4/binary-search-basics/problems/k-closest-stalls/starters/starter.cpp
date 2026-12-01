#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);   // stall positions, sorted
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        int k;
        cin >> x >> k;
        out += "0";   // TODO: the k stalls closest to x, in increasing position
        out += '\n';
    }
    cout << out;
    return 0;
}
