#include <bits/stdc++.h>
using namespace std;

// Correct but slow: from every day it walks forward to the first day that is more than c higher.
// When the river falls or stays flat, every walk goes to the end: about n^2 / 2 = 7 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    string out;
    for (int d = 0; d < n; d++) {
        int w = -1;
        long long limit = (long long)a[d] + c;
        for (int j = d + 1; j < n; j++) {
            if (a[j] > limit) {
                w = j - d;
                break;
            }
        }
        if (d) out += ' ';
        out += to_string(w);
    }
    cout << out << '\n';
    return 0;
}
