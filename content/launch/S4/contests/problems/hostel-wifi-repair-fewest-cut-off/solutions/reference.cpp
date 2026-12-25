#include <bits/stdc++.h>
using namespace std;

// Student i is online from minute l[i] to r[i]. Return {disturbed, start}.
pair<int, int> quietWindow(int n, int T, int d, const vector<int>& l, const vector<int>& r) {
    vector<int> starts(l), ends(r);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int best = n + 1, at = 0;
    for (int i = -1; i < n; i++) {
        int s = i < 0 ? 0 : ends[i] + 1;
        if (s > T - d) break;
        int done = lower_bound(ends.begin(), ends.end(), s) - ends.begin();
        int later = starts.end() - upper_bound(starts.begin(), starts.end(), s + d - 1);
        int hit = n - done - later;  // viz: try
        if (hit < best) {
            best = hit;
            at = s;
        }
    }
    return {best, at};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T, d;
    cin >> n >> T >> d;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    auto [hit, at] = quietWindow(n, T, d, l, r);
    cout << hit << ' ' << at << '\n';
    return 0;
}
