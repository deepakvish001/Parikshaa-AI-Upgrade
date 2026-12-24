#include <bits/stdc++.h>
using namespace std;

struct Busy {
    int p, a, e;
};

// Return the earliest start or -1.
int earliestSlot(int n, int k, int d, int T, const vector<Busy>& busy) {
    vector<pair<int, int>> events;
    for (const Busy& x : busy) {
        events.push_back({x.a, 1});
        events.push_back({x.e, -1});
    }
    sort(events.begin(), events.end());
    events.push_back({T, 0});
    int away = 0, last = 0, start = 0;
    for (auto [time, change] : events) {
        if (time > last) {
            if (n - away < k) start = time;
            else if (time - start >= d) return start;
            last = time;
        }
        away += change;  // viz: event
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d, T, b;
    cin >> n >> k >> d >> T >> b;
    vector<Busy> busy(b);
    for (Busy& x : busy) cin >> x.p >> x.a >> x.e;
    cout << earliestSlot(n, k, d, T, busy) << '\n';
    return 0;
}
