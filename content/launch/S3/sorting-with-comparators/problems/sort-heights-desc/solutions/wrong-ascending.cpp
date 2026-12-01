#include <bits/stdc++.h>
using namespace std;

// Bug: plain sort() puts the smallest first, and the program prints that order as it is.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    sort(h.begin(), h.end());
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(h[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
