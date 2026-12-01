#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto &x : c) cin >> x;
    // w = how many entries are kept so far; the kept entries are c[0..w-1]
    int w = 0;
    int dropped = 0;
    for (int i = 0; i < n; i++) {
        // keep c[i] unless the 2 entries written just before are already this card
        if (w < 2 || c[i] != c[w - 2]) {
            c[w] = c[i];
            w++;   // viz: keep
        } else {
            dropped++;   // viz: drop
        }
    }
    string out = to_string(w) + "\n";
    for (int i = 0; i < w; i++) {
        if (i) out += ' ';
        out += to_string(c[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
