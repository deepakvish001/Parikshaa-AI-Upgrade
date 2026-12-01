#include <bits/stdc++.h>
using namespace std;

// WRONG: the right search, but the count is an int. With 10^5 venues and 10^5 caterers the
// answer can reach 10^10, far past 2147483647, and the int wraps around.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    sort(B.begin(), B.end());
    string out;
    for (int qi = 0; qi < q; qi++) {
        long long t;
        cin >> t;
        int total = 0;
        for (long long a : A) total += upper_bound(B.begin(), B.end(), t - a) - B.begin();
        out += to_string(total) + "\n";
    }
    cout << out;
}
