#include <bits/stdc++.h>
using namespace std;

struct Event {
    long long t;
    int idx;
    bool in;
    long long v;
};

// Sort by time (ties by log order), then pour in and draw out with 2 small helpers.
// level + v reaches 4 * 10^9 and the spill total 10^14: long long everywhere.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap, level;
    cin >> n >> cap >> level;
    vector<Event> ev(n);
    for (int i = 0; i < n; i++) {
        string kind;
        cin >> ev[i].t >> kind >> ev[i].v;
        ev[i].idx = i;
        ev[i].in = (kind == "IN");
    }
    sort(ev.begin(), ev.end(), [](const Event& a, const Event& b) {
        if (a.t != b.t) return a.t < b.t;
        return a.idx < b.idx;  // std::sort is not stable: say the tie rule yourself
    });
    long long spilled = 0;
    auto pourIn = [&](long long v) {
        level += v;
        if (level > cap) {
            spilled += level - cap;
            level = cap;
        }
    };
    auto drawOut = [&](long long v) {
        level -= v;
        if (level < 0) level = 0;
    };
    string out;
    for (const Event& e : ev) {
        if (e.in) pourIn(e.v); else drawOut(e.v);
        out += to_string(level) + "\n";                                        // viz: event
    }
    out += to_string(spilled) + "\n";                                          // viz: total
    cout << out;
    return 0;
}
