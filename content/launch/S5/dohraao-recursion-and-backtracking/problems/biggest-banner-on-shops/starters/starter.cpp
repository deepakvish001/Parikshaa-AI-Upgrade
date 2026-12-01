#include <bits/stdc++.h>
using namespace std;

vector<long long> h, w;

// Return the biggest banner area over shops lo..hi: (lowest awning) * (total width).
// Areas reach 10^18: use long long.
long long bestArea(int lo, int hi) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    int n;
    cin >> n;
    w.resize(n);
    h.resize(n);
    for (auto& v : w) cin >> v;
    for (auto& v : h) cin >> v;
    cout << bestArea(0, n - 1) << '\n';
    return 0;
}
