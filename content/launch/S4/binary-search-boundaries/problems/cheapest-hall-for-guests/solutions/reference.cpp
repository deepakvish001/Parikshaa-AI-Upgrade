#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> halls(n);   // (capacity, rent)
    for (int i = 0; i < n; i++) cin >> halls[i].first >> halls[i].second;
    sort(halls.begin(), halls.end());   // by capacity
    vector<int> cap(n), rent(n), suf(n);
    for (int i = 0; i < n; i++) {
        cap[i] = halls[i].first;
        rent[i] = halls[i].second;
    }
    // suf[i] = the smallest rent among the halls i, i + 1, ..., n - 1 (all at least as big as hall i)
    for (int i = n - 1; i >= 0; i--) {
        suf[i] = (i == n - 1) ? rent[i] : std::min(rent[i], suf[i + 1]);   // viz: suffix
    }
    string out;
    while (q--) {
        int g;
        cin >> g;
        // first true of "cap[i] >= g": the smallest hall that fits g guests
        int lo = 0, hi = n - 1, idx = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (cap[mid] >= g) {
                idx = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        int ans = (idx >= 0) ? suf[idx] : -1;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
