#include <bits/stdc++.h>
using namespace std;

struct Event {
    double angle;
    int entering;
    long long change;
};

double angleKey(long long u, long long v) {
    double part = (double)u / (double)(llabs(u) + llabs(v));
    return (v > 0 || (v == 0 && u < 0)) ? 1 - part : 3 + part;
}

// points holds {x, y, w}. Return the largest total seen.
long long bestView(const vector<array<int, 3>>& points) {
    long long current = 0, best = LLONG_MIN;
    vector<Event> events;
    events.reserve(2 * points.size());
    for (auto [x, y, w] : points) {
        if (x > 0 || (x == 0 && y > 0)) current += w;
        events.push_back({angleKey(y, -x), 1, w});
        events.push_back({angleKey(-y, x), 0, -(long long)w});
    }
    sort(events.begin(), events.end(), [](const Event& a, const Event& b) {
        return a.angle != b.angle ? a.angle < b.angle : a.entering > b.entering;
    });
    for (size_t i = 0; i < events.size(); i++) {
        current += events[i].change;  // viz: turn
        bool last = i + 1 == events.size() || events[i + 1].angle != events[i].angle || events[i + 1].entering != events[i].entering;
        if (last) best = max(best, current);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> points(n);
    for (auto& p : points) cin >> p[0] >> p[1] >> p[2];
    cout << bestView(points) << '\n';
    return 0;
}
