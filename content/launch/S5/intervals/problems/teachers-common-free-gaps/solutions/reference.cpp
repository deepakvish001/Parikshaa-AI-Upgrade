#include <bits/stdc++.h>
using namespace std;

// busy: every busy period [l, r) of every teacher, in one list. A minute is free for the meeting
// only if no teacher is busy then.
vector<pair<int, int>> freeWindows(int dayStart, int dayEnd, vector<pair<int, int>>& busy) {
    sort(busy.begin(), busy.end());
    vector<pair<int, int>> res;
    int cur = dayStart;  // every minute in [dayStart, cur) is already known to be busy
    for (auto& b : busy) {
        int l = b.first, r = b.second;
        if (l > cur && cur < dayEnd) {
            // Nobody is busy during [cur, l): a free window (cut at the end of the day).
            res.push_back({cur, std::min(l, dayEnd)});  // viz: gap
        }
        cur = std::max(cur, r);  // viz: busy
    }
    if (cur < dayEnd) res.push_back({cur, dayEnd});
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k, dayStart, dayEnd;
        cin >> k >> dayStart >> dayEnd;
        vector<pair<int, int>> busy;
        for (int i = 0; i < k; i++) {
            int c;
            cin >> c;
            for (int j = 0; j < c; j++) {
                int l, r;
                cin >> l >> r;
                busy.push_back({l, r});
            }
        }
        vector<pair<int, int>> res = freeWindows(dayStart, dayEnd, busy);
        out += to_string(res.size()) + "\n";
        for (auto& w : res) out += to_string(w.first) + " " + to_string(w.second) + "\n";
    }
    cout << out;
    return 0;
}
