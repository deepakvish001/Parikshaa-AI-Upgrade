#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: paints every minute from start to end with for (m = s; m <= e; m++). For an
// event that crosses midnight (end < start) the loop does not run at all, so the event vanishes.
const int DAY = 1440, MAXH = 1000;
static int cnt[MAXH + 1][DAY];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<bool> used(MAXH + 1, false);
    for (int i = 0; i < n; i++) {
        int h;
        string a, b;
        cin >> h >> a >> b;
        int s = stoi(a.substr(0, 2)) * 60 + stoi(a.substr(3, 2));
        int e = stoi(b.substr(0, 2)) * 60 + stoi(b.substr(3, 2));
        used[h] = true;
        for (int m = s; m <= e; m++) cnt[h][m]++;
    }
    vector<string> blocks;
    int bestHall = 0, bestBusy = -1;
    char buf[48];
    for (int h = 1; h <= MAXH; h++) {
        if (!used[h]) continue;
        int busy = 0;
        for (int m = 0; m < DAY; m++) if (cnt[h][m] > 0) busy++;
        for (int m = 0; m < DAY; m++) {
            if (cnt[h][m] < 2) continue;
            int first = m;
            while (m + 1 < DAY && cnt[h][m + 1] >= 2) m++;
            snprintf(buf, sizeof buf, "%d %02d:%02d %02d:%02d", h, first / 60, first % 60, m / 60, m % 60);
            blocks.push_back(buf);
        }
        if (busy > bestBusy) { bestHall = h; bestBusy = busy; }
    }
    string out = to_string(blocks.size()) + '\n';
    for (auto& x : blocks) out += x + '\n';
    out += to_string(bestHall) + ' ' + to_string(bestBusy) + '\n';
    cout << out;
    return 0;
}
