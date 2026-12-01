#include <bits/stdc++.h>
using namespace std;

// Reduces k with % b.size(). size() is unsigned (size_t), so a negative k is first turned
// into 2^64 + k, a huge positive number, and (2^64 + k) % n is not k mod n unless n divides 2^64.
// For n = 3 and k = -1 it gives 0: the scroll is lost.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> b(n);
    for (auto& x : b) cin >> x;
    long long off = 0;
    string out;
    for (int qi = 0; qi < q; qi++) {
        int t;
        cin >> t;
        if (t == 1) {
            long long k;
            cin >> k;
            off = (off + k % b.size()) % b.size();
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            b[(p - 1 - off + n) % n] = v;
        } else {
            long long p;
            cin >> p;
            out += to_string(b[(p - 1 - off + n) % n]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
