#include <bits/stdc++.h>
using namespace std;

// Mistake: adds every stretch again from scratch, 3 nested loops. Correct, but at n = 4000 it
// does about n^3 / 6 = 10^10 additions, far over 1 second.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    long long count = 0;
    for (int lo = 0; lo < n; lo++) {
        for (int hi = lo; hi < n; hi++) {
            long long total = 0;
            for (int k = lo; k <= hi; k++) total += r[k];
            if (total > 0) count++;
        }
    }
    cout << count << "\n";
    return 0;
}
