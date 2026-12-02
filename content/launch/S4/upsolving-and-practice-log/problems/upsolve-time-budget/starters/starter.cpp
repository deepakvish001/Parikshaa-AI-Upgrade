#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> t(n);   // seconds each problem needs
    for (auto &x : t) cin >> x;
    // TODO: prepare what you need from t here
    string out;
    while (q--) {
        long long b;
        cin >> b;
        long long cnt = 0, total = 0;   // TODO: the most problems that fit in b seconds, and their time
        out += to_string(cnt);
        out += ' ';
        out += to_string(total);
        out += '\n';
    }
    cout << out;
    return 0;
}
