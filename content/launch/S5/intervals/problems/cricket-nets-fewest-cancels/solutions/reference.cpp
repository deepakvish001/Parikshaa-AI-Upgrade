#include <bits/stdc++.h>
using namespace std;

// bookings: (l, r) pairs; a session uses the net during [l, r), so a session may start when another ends.
int fewestCancels(vector<pair<int, int>>& bookings) {
    // Greedy by end: keep the session that frees the net earliest, cancel what clashes with the kept ones.
    sort(bookings.begin(), bookings.end(),
         [](const pair<int, int>& x, const pair<int, int>& y) { return x.second < y.second; });
    int freeAt = 0;  // the net is free from this minute on
    int cancelled = 0;
    for (auto& b : bookings) {
        int l = b.first, r = b.second;
        if (l >= freeAt) {
            // No clash with the last kept session: keep this one.
            freeAt = r;  // viz: keep
        } else {
            // Starts before the net is free: cancel it.
            cancelled += 1;  // viz: cancel
        }
    }
    return cancelled;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<int, int>> bookings(n);
        for (auto& b : bookings) cin >> b.first >> b.second;
        out += to_string(fewestCancels(bookings)) + "\n";
    }
    cout << out;
    return 0;
}
