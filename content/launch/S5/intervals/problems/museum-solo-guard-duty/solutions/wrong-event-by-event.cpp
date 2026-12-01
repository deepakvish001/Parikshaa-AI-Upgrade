#include <bits/stdc++.h>
using namespace std;

// Wrong: handles one event at a time and judges the piece after each event, even when the
// next event is at the same time. At a handover the piece in between has length 0, but it
// still breaks the solo stretch: a guard whose own shifts touch gets two stretches.
struct Shift {
    int g, l, r;
};

// Sweep over arrivals (+g) and departures (-g). count = guards on duty, idsum = sum of their
// numbers; when count == 1, idsum is the lone guard. idsum can pass 2^31: long long.
// Returns {total solo time, best guard (or -1), its solo time, longest unbroken solo stretch}.
array<long long, 4> soloDuty(const vector<Shift>& shifts) {
    vector<pair<int, int>> ev;
    for (const auto& s : shifts) {
        ev.push_back({s.l, s.g});
        ev.push_back({s.r, -s.g});
    }
    sort(ev.begin(), ev.end());
    vector<long long> solo(100001, 0);
    long long total = 0, longest = 0, runLen = 0, idsum = 0;
    int runG = -1, count = 0;
    size_t i = 0, m = ev.size();
    while (i < m) {
        int t = ev[i].first;
        {
            int g = ev[i].second;  // one event at a time, even when more happen at time t
            count += g > 0 ? 1 : -1;
            idsum += g;
            i++;
        }
        if (i == m) break;
        long long length = ev[i].first - t;  // the piece [t, next event time)
        if (count == 1) {
            int who = (int)idsum;
            total += length;
            solo[who] += length;
            if (runG == who) runLen += length;
            else { runG = who; runLen = length; }
            longest = std::max(longest, runLen);
        } else {
            runG = -1; runLen = 0;
        }
    }
    long long bestG = -1, best = 0;
    for (int g = 1; g <= 100000; g++)
        if (solo[g] > best) { best = solo[g]; bestG = g; }
    return {total, bestG, best, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Shift> shifts(n);
    for (auto& s : shifts) cin >> s.g >> s.l >> s.r;
    auto res = soloDuty(shifts);
    cout << res[0] << ' ' << res[1] << ' ' << res[2] << ' ' << res[3] << '\n';
    return 0;
}
