#include <bits/stdc++.h>
using namespace std;

// House i sends a[i] to every multiple j = i, 2i, 3i, ... <= n.
// Total steps: n/1 + n/2 + ... + n/n, about n ln n = 1.2 * 10^6 for n = 10^5.
// b[j] is at most 128 * 10^4 (no j <= 10^5 has more than 128 divisors): int is enough.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1), b(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) {
        for (int j = i; j <= n; j += i) {
            b[j] += a[i];               // viz: add
        }
    }
    string line;                        // viz: done
    for (int j = 1; j <= n; j++) {
        if (j > 1) line += ' ';
        line += to_string(b[j]);
    }
    line += '\n';
    cout << line;
    return 0;
}
