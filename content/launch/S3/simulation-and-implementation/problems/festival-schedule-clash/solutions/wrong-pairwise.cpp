#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: correct rules, but clashes are found pair by pair. For every 2 events of the
// same hall it checks every minute of the day and marks the minutes both cover. With thousands of
// events in 1 hall that is millions of pairs times 1440 minutes.
const int DAY = 1440, MAXH = 1000;

bool covers(int s, int e, int m) { return s <= e ? (s <= m && m <= e) : (m >= s || m <= e); }

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<pair<int, int>>> ev(MAXH + 1);
    for (int i = 0; i < n; i++) {
        int h;
        string a, b;
        cin >> h >> a >> b;
        ev[h].push_back({stoi(a.substr(0, 2)) * 60 + stoi(a.substr(3, 2)), stoi(b.substr(0, 2)) * 60 + stoi(b.substr(3, 2))});
    }
    vector<string> blocks;
    int bestHall = 0, bestBusy = -1;
    char buf[48];
    for (int h = 1; h <= MAXH; h++) {
        if (ev[h].empty()) continue;
        vector<bool> clash(DAY, false), busy(DAY, false);
        for (auto& p : ev[h]) for (int m = 0; m < DAY; m++) if (covers(p.first, p.second, m)) busy[m] = true;
        for (size_t x = 0; x < ev[h].size(); x++)
            for (size_t y = x + 1; y < ev[h].size(); y++)
                for (int m = 0; m < DAY; m++)
                    if (covers(ev[h][x].first, ev[h][x].second, m) && covers(ev[h][y].first, ev[h][y].second, m)) clash[m] = true;
        int b = 0;
        for (int m = 0; m < DAY; m++) if (busy[m]) b++;
        for (int m = 0; m < DAY; m++) {
            if (!clash[m]) continue;
            int first = m;
            while (m + 1 < DAY && clash[m + 1]) m++;
            snprintf(buf, sizeof buf, "%d %02d:%02d %02d:%02d", h, first / 60, first % 60, m / 60, m % 60);
            blocks.push_back(buf);
        }
        if (b > bestBusy) { bestHall = h; bestBusy = b; }
    }
    string out = to_string(blocks.size()) + '\n';
    for (auto& x : blocks) out += x + '\n';
    out += to_string(bestHall) + ' ' + to_string(bestBusy) + '\n';
    cout << out;
    return 0;
}
