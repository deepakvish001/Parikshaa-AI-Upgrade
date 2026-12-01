#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        int n;
        cin >> n;
        vector<int> q(n);
        for (auto &x : q) cin >> x;
        // TODO: an order of the tickets 1..n whose running maximum is q, or -1
        out += '\n';
    }
    cout << out;
    return 0;
}
