#include <bits/stdc++.h>
using namespace std;

// Times are up to 2 * 10^9 in size and can be negative, so a gap can reach 4 * 10^9: past
// the int limit. Everything is long long. assert() checks the promise that the times are
// distinct; it is on unless the program is compiled with -DNDEBUG.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n);
    for (auto &x : t) cin >> x;
    sort(t.begin(), t.end());
    long long best = 0, a = 0, b = 0; // every gap is at least 1
    for (int i = 1; i < n; i++) {
        assert(t[i] != t[i - 1]);
        long long g = t[i] - t[i - 1];                                         // viz: check
        if (g > best) {
            best = g, a = t[i - 1], b = t[i];                                  // viz: take
        }
    }
    cout << best << ' ' << a << ' ' << b << '\n';                              // viz: done
    return 0;
}
