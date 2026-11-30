#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    // TODO: prepare what you need for the rounds here
    for (int k = 0; k < m; k++) {
        int l, r;
        cin >> l >> r;
        // TODO: record the round l..r
    }
    vector<long long> a(n + 1, 0);   // TODO: the laddoos of seats 1..n
    string out;
    for (int j = 1; j <= n; j++) {
        out += to_string(a[j]);
        out += (j < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
