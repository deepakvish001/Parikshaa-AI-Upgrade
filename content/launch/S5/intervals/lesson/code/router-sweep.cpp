#include <bits/stdc++.h>
using namespace std;

// Hostel Wi-Fi sessions: a student is online from minute s up to minute e, half-open [s, e).
// Sweep the events in time order. Between two event times the count does not change,
// so each gap [t, next t) is one flat piece of the timeline.
int main() {
    vector<pair<int, int>> sessions = {{2, 9}, {4, 6}, {5, 12}, {11, 15}, {18, 20}, {6, 8}, {12, 13}};
    vector<pair<int, int>> ev;
    for (auto [s, e] : sessions) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end());  // time first; at the same time -1 (leave) before +1 (join)

    int cur = 0, best = 0, bestFrom = 0, bestTo = 0, online = 0;
    for (size_t i = 0; i < ev.size(); i++) {
        cur += ev[i].second;
        if (i + 1 < ev.size() && ev[i + 1].first == ev[i].first) continue;  // finish this moment first
        if (i + 1 == ev.size()) break;
        int from = ev[i].first, to = ev[i + 1].first;
        cout << "from " << from << " to " << to << ": " << cur << " online\n";
        if (cur > 0) online += to - from;
        if (cur > best) {
            best = cur;
            bestFrom = from;
            bestTo = to;
        } else if (cur == best && from == bestTo) {
            bestTo = to;  // the peak goes on without a break
        }
    }
    cout << "peak " << best << " from " << bestFrom << " to " << bestTo << "\n";
    cout << "someone online for " << online << " minutes\n";
}
