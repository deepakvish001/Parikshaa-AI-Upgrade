#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const char *names[6] = {"misread", "edge-case", "overflow", "algorithm", "implementation", "time-limit"};
    int n, q;
    cin >> n >> q;
    vector<int> a(n + 1, 0);   // a[1..n], each 1..6
    for (int i = 1; i <= n; i++) cin >> a[i];
    // TODO: prepare what you need from a here
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        int best = 0, cnt = 0;   // TODO: the most frequent category among the entries l..r
        out += names[best];
        out += ' ';
        out += to_string(cnt);
        out += '\n';
    }
    cout << out;
    return 0;
}
