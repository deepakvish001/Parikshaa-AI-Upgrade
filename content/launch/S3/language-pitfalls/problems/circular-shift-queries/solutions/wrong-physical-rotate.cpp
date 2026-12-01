#include <bits/stdc++.h>
using namespace std;

// Really moves the values on every scroll with std::rotate, after reducing k correctly. Each
// scroll costs O(n), so 10^5 scrolls of 10^5 values are about 10^10 moves.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string out;
    for (int qi = 0; qi < q; qi++) {
        int t;
        cin >> t;
        if (t == 1) {
            long long k;
            cin >> k;
            long long s = (k % n + n) % n;      // scroll right by s
            rotate(a.begin(), a.begin() + (n - s) % n, a.end());
        } else if (t == 2) {
            long long p, v;
            cin >> p >> v;
            a[p - 1] = v;
        } else {
            long long p;
            cin >> p;
            out += to_string(a[p - 1]);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
