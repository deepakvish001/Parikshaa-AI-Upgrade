#include <bits/stdc++.h>
using namespace std;

// Sort B once. For each budget t and each venue cost a, the good caterers are those with
// b <= t - a: in sorted B they are the first upper_bound(t - a) values. Costs reach 2 * 10^9 and
// budgets 4 * 10^9, and the count reaches 10^10, so t, t - a and total are long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    sort(B.begin(), B.end());                                                  // viz: sorted
    // Sorting A is not needed for the answer, but then the keys t - a come in decreasing order,
    // the searches touch nearby parts of B one after another, and the loop runs about 3x faster.
    sort(A.begin(), A.end());
    string out;
    for (int qi = 0; qi < q; qi++) {
        long long t;
        cin >> t;
        long long total = 0;
        for (long long a : A) {
            long long k = upper_bound(B.begin(), B.end(), t - a) - B.begin();
            total += k;                                                        // viz: search
        }
        out += to_string(total) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
