#include <bits/stdc++.h>
using namespace std;

// Checklist: HH:MM is minute 60 * HH + MM; start and end are both inclusive; end < start means the
// event crosses midnight and covers start..1439 and 0..end; 2+ events on a minute make it a clash
// minute; a clash block is a maximal run of clash minutes that never wraps past 23:59; blocks are
// printed by hall, then start; then the hall with the most busy minutes, the smallest on a tie.
// State: a difference array of 1441 counters per hall.
const int DAY = 1440, MAXH = 1000;
static int diffs[MAXH + 1][DAY + 1];
string out;

int minuteOf(const string& t) { return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2)); }

string clockOf(int m) {
    char buf[16];
    snprintf(buf, sizeof buf, "%02d:%02d", m / 60, m % 60);
    return buf;
}

// Add 1 to every minute from a to b, both inclusive.
void cover(int* diff, int a, int b) {
    diff[a] += 1;
    diff[b + 1] -= 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<bool> used(MAXH + 1, false);
    for (int i = 0; i < n; i++) {
        int h;
        string st, en;
        cin >> h >> st >> en;
        int s = minuteOf(st), e = minuteOf(en);
        used[h] = true;
        if (s <= e) cover(diffs[h], s, e);
        else {
            cover(diffs[h], s, DAY - 1);
            cover(diffs[h], 0, e);
        }
    }
    vector<string> blocks;
    int bestHall = 0, bestBusy = -1;
    vector<int> cnt(DAY);
    for (int h = 1; h <= MAXH; h++) {
        if (!used[h]) continue;
        int run = 0, busy = 0;
        for (int m = 0; m < DAY; m++) {
            run += diffs[h][m];
            cnt[m] = run;
            if (run > 0) busy++;
        }
        for (int m = 0; m < DAY; m++) {
            if (cnt[m] < 2) continue;
            int first = m;
            while (m + 1 < DAY && cnt[m + 1] >= 2) m++;
            blocks.push_back(to_string(h) + ' ' + clockOf(first) + ' ' + clockOf(m));    // viz: block
        }
        if (busy > bestBusy) {
            bestHall = h;
            bestBusy = busy;                                                            // viz: busy
        }
    }
    out += to_string(blocks.size()) + '\n';
    for (auto& b : blocks) out += b + '\n';
    out += to_string(bestHall) + ' ' + to_string(bestBusy) + '\n';
    cout << out;
    return 0;
}
