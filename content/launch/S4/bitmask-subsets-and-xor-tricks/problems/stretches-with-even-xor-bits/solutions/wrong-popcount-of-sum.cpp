#include <bits/stdc++.h>
using namespace std;

// Bug: adds the codes of a stretch instead of XORing them, and counts the 1 bits of the sum.
// A sum has carries, so 1 + 1 = 2 has 1 bit while 1 ^ 1 = 0 has none.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        pre[i + 1] = pre[i] + x;
    }
    string out;
    while (q--) {
        int l, r;
        cin >> l >> r;
        long long even = 0, odd = 0;
        for (int x = l; x <= r; x++) {
            for (int y = x; y <= r; y++) {
                long long s = pre[y + 1] - pre[x];
                if (__builtin_popcountll(s) % 2 == 0) even++;
                else odd++;
            }
        }
        out += to_string(even) + " " + to_string(odd) + "\n";
    }
    cout << out;
    return 0;
}
