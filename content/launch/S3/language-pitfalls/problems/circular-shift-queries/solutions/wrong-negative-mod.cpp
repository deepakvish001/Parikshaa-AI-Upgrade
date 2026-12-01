#include <bits/stdc++.h>
using namespace std;

// Uses % as if it were the maths remainder. In C++ the result keeps the sign of the left side:
// (p - 1 - off) % n is negative whenever p - 1 < off, and a negative k makes off negative too.
// b[negative] reads memory outside the vector: garbage, or a crash.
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
            off = (off + k) % n;
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            b[(p - 1 - off) % n] = v;
        } else {
            long long p;
            cin >> p;
            out += to_string(b[(p - 1 - off) % n]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
