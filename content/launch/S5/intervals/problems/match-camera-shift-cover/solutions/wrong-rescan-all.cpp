#include <bits/stdc++.h>
using namespace std;

// Slow: the right farthest-reach rule, but with no sort, so every round scans all n shifts
// again. That is O(n * answer): with 5 * 10^4 shifts that are all needed, about
// 2.5 * 10^9 steps.
int fewestCameras(const vector<pair<int, int>>& shifts, int T) {
    int cur = 0, count = 0;
    while (cur < T) {
        int reach = cur;
        for (const auto& s : shifts)
            if (s.first <= cur && s.second > reach) reach = s.second;
        if (reach == cur) return -1;
        cur = reach;
        count++;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, T;
        cin >> n >> T;
        vector<pair<int, int>> shifts(n);
        for (auto& s : shifts) cin >> s.first >> s.second;
        cout << fewestCameras(shifts, T) << '\n';
    }
    return 0;
}
