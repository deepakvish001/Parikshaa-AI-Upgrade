#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<long long> d(m);   // the day each mistake was logged
    for (auto &x : d) cin >> x;
    // TODO: prepare what you need from d here
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long ans = 0;   // TODO: how many reviews fall on days l..r
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
