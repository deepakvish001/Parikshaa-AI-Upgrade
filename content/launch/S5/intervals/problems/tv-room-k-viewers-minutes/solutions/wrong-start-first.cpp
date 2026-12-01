#include <bits/stdc++.h>
using namespace std;

// Wrong: at the same minute it lets arrivals come before leaves, so a student who leaves at minute 10
// and one who arrives at minute 10 are counted together and the peak is too big.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<pair<int, int>> ev;
        for (int i = 0; i < n; i++) {
            int l, r;
            cin >> l >> r;
            ev.push_back({l, -1});  // -1 sorts first: arrival before leave
            ev.push_back({r, 1});
        }
        sort(ev.begin(), ev.end());
        int active = 0, peak = 0, prev = 0;
        long long crowded = 0;
        for (auto& e : ev) {
            if (active >= k) crowded += e.first - prev;
            prev = e.first;
            active += (e.second == -1) ? 1 : -1;
            peak = std::max(peak, active);
        }
        cout << peak << " " << crowded << "\n";
    }
    return 0;
}
