#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every rider it walks from stop l, adding fares while the card can pay. That is
// O(n) per rider, about 8 * 10^9 steps for 2 * 10^5 stops and 4 * 10^4 riders who can reach the last stop.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> f(n, 0);   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
    for (int i = 1; i < n; i++) cin >> f[i];
    string out;
    while (q--) {
        int l;
        long long b;
        cin >> l >> b;
        int r = l;
        long long spent = 0;
        while (r < n && spent + f[r] <= b) {
            spent += f[r];
            r++;
        }
        out += to_string(r);
        out += '\n';
    }
    cout << out;
    return 0;
}
