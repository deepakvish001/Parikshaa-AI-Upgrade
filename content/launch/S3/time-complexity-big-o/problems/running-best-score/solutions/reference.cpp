#include <bits/stdc++.h>
using namespace std;

// One pass: keep the best score so far. Start from a[0], never from 0, because scores can be negative.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    int best = a[0];                       // viz: first
    string out;
    out.reserve(12LL * n + 1);
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (x > best) {
            best = x;                      // viz: better
        }
        if (i > 0) out += ' ';
        out += to_string(best);            // viz: record
    }
    out += '\n';
    cout << out;
    return 0;
}
