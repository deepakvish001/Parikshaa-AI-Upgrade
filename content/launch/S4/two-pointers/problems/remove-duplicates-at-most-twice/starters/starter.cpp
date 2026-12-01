#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto &x : c) cin >> x;
    int w = 0;
    // TODO: keep each card number at most 2 times, in place, in order; w = entries kept
    string out = to_string(w) + "\n";
    for (int i = 0; i < w; i++) {
        if (i) out += ' ';
        out += to_string(c[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
