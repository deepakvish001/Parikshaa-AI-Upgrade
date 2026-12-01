#include <bits/stdc++.h>
using namespace std;

// A lab has 2 microscopes. A booking [s, e) asks for one of them from minute s up to minute e.
// The calendar is a map: time -> change (+1 at a start, -1 at an end). Walking the map in key
// order with a running sum gives how many are in use at every moment.
map<int, int> cal;

bool book(int s, int e, int limit) {
    cal[s]++;
    cal[e]--;
    int cur = 0;
    for (auto [t, d] : cal) {
        cur += d;
        if (cur > limit) {  // too many at once: undo and refuse
            if (--cal[s] == 0) cal.erase(s);
            if (++cal[e] == 0) cal.erase(e);
            return false;
        }
    }
    return true;
}

int main() {
    int req[7][2] = {{10, 20}, {15, 25}, {12, 18}, {20, 30}, {5, 10}, {24, 28}, {25, 26}};
    for (auto& r : req)
        cout << "[" << r[0] << "," << r[1] << "): " << (book(r[0], r[1], 2) ? "ACCEPT" : "REJECT") << "\n";
    cout << "in use:";
    int cur = 0;
    for (auto [t, d] : cal) {
        if (d == 0) continue;
        cur += d;
        cout << " " << t << "->" << cur;
    }
    cout << "\n";
}
