#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        long long n;
        cin >> n;
        long long ans = 0;   // TODO: d(1) + d(2) + ... + d(n)
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
