#include <bits/stdc++.h>
using namespace std;

// cin >> x skips every space and line break before a number, so the layout of the input does
// not matter. The sum can reach 2 * 10^14 in size, so it is long long. best starts at the first
// number, not at 0: all the numbers may be negative.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    long long total = 0, best = 0;
    int best_pos = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        cin >> x;
        total += x;                                                            // viz: add
        if (i == 1 || x > best) {
            best = x;
            best_pos = i;                                                      // viz: best
        }
    }
    cout << total << '\n' << best << ' ' << best_pos << '\n';
    return 0;
}
