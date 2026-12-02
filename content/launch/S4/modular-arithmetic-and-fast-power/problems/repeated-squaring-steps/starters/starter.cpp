#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long x, k;
        cin >> x >> k;
        long long ans = 0;   // TODO: the side after k rounds, starting from side x
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
