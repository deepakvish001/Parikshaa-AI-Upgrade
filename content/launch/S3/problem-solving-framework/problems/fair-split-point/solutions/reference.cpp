#include <bits/stdc++.h>
using namespace std;

// Prefix sums: the first k days add up to pre, the rest to total - pre, so the gap
// is |2 * pre - total|. Sums reach 8 * 10^13 in size: long long everywhere.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long total = 0;
    for (auto& x : a) {
        cin >> x;
        total += x;
    }
    long long best = -1, pre = 0;
    int best_k = 0;
    for (int k = 1; k < n; k++) {
        pre += a[k - 1];
        long long diff = llabs(2 * pre - total);
        if (best < 0 || diff < best) {
            best = diff;
            best_k = k;
        }
        long long right = total - pre;                                         // viz: split
        (void)right;
    }
    string out = to_string(best) + " " + to_string(best_k) + "\n";             // viz: answer
    cout << out;
    return 0;
}
