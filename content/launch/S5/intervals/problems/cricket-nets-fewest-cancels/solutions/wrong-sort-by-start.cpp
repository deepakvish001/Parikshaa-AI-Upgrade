#include <bits/stdc++.h>
using namespace std;

// Wrong: sorts by start and keeps a session whenever the net is free at its start. A long session that
// starts early blocks many short sessions that it should have given way to.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<int, int>> b(n);
        for (auto& x : b) cin >> x.first >> x.second;
        sort(b.begin(), b.end());
        int freeAt = 0, cancelled = 0;
        for (auto& x : b) {
            if (x.first >= freeAt) freeAt = x.second;
            else cancelled++;
        }
        cout << cancelled << "\n";
    }
    return 0;
}
