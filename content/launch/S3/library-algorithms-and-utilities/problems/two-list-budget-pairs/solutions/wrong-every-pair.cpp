#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): tries every venue with every caterer for every budget. With 10^5 of each,
// that is 10^10 pairs for 1 budget, and up to 20 budgets.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    string out;
    for (int qi = 0; qi < q; qi++) {
        long long t;
        cin >> t;
        long long total = 0;
        for (long long a : A)
            for (long long b : B)
                if (a + b <= t) total++;
        out += to_string(total) + "\n";
    }
    cout << out;
}
