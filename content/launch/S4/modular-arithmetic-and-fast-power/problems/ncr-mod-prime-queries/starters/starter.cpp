#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    // TODO: prepare what you need before the queries
    string out;
    while (q--) {
        int n, r;
        cin >> n >> r;
        long long ans = 0;   // TODO: C(n, r) mod MOD
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
