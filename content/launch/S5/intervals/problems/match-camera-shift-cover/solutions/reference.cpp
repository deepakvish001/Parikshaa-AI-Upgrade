#include <bits/stdc++.h>
using namespace std;

// Greedy: sort by start. [0, cur) is already covered. Among the shifts that start at or
// before cur (touching is a smooth handover), take the one that reaches farthest.
int fewestCameras(vector<pair<int, int>>& shifts, int T) {
    sort(shifts.begin(), shifts.end());
    int n = shifts.size();
    int cur = 0, count = 0, i = 0;
    while (cur < T) {
        int reach = cur;
        while (i < n && shifts[i].first <= cur) {
            int r = shifts[i].second;
            reach = std::max(reach, r);  // viz: look
            i++;
        }
        if (reach == cur) return -1;  // viz: gap
        cur = reach;
        count++;  // viz: pick
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, T;
        cin >> n >> T;
        vector<pair<int, int>> shifts(n);
        for (auto& s : shifts) cin >> s.first >> s.second;
        out += to_string(fewestCameras(shifts, T));
        out += '\n';
    }
    cout << out;
    return 0;
}
