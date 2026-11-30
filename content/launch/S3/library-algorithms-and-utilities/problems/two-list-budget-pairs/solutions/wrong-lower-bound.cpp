#include <bits/stdc++.h>
using namespace std;

// WRONG: lower_bound(t - a) counts the caterers with b < t - a. A caterer with b == t - a
// makes a + b == t, which fits the budget, but it is not counted.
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
        long long total = 0;
        for (long long a : A) total += lower_bound(B.begin(), B.end(), t - a) - B.begin();
        out += to_string(total) + "\n";
    }
    cout << out;
}
