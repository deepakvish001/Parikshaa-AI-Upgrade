#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long l, r;
        cin >> l >> r;
        long long ans = 0;   // TODO: the AND of every day number from l to r
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
