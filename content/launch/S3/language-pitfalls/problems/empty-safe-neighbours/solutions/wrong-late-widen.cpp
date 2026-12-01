#include <bits/stdc++.h>
using namespace std;

// Bug: the values are stored as int (each one fits), and the answer is long long. But in
// long long d = llabs(a[i + 1] - a[i]) the subtraction runs in int before llabs ever sees it:
// 2000000000 - (-2000000000) wraps to -294967296, so d is 294967296.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 1; j <= q; j++) {
        int k;
        cin >> k;
        vector<int> a(k);
        for (auto& x : a) cin >> x;
        long long best = 0;
        for (int i = 0; i + 1 < k; i++) {
            long long d = llabs(a[i + 1] - a[i]);
            best = max(best, d);
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
