#include <bits/stdc++.h>
using namespace std;

// The same buses, counted with two tie-breaks.
// Half-open [s, e): a leave at t and an arrival at t never meet, so -1 goes first.
// Closed [s, e]: both are there at minute t, so +1 goes first.
int peak(const vector<pair<int, int>>& v, bool leaveFirst, vector<int>& when) {
    vector<pair<int, int>> ev;
    for (auto [s, e] : v) {
        ev.push_back({s, +1});
        ev.push_back({e, -1});
    }
    sort(ev.begin(), ev.end(), [&](const pair<int, int>& a, const pair<int, int>& b) {
        if (a.first != b.first) return a.first < b.first;
        return leaveFirst ? a.second < b.second : a.second > b.second;
    });
    int cur = 0, best = 0;
    for (auto [t, d] : ev) {
        cur += d;
        if (cur > best) {
            best = cur;
            when.clear();
        }
        if (cur == best && d == +1) when.push_back(t);
    }
    return best;
}

int blocks(vector<pair<int, int>> v, int gap) {  // merge, joining when l <= last end + gap
    sort(v.begin(), v.end());
    int n = 0, end = 0;
    for (auto [l, r] : v) {
        if (n == 0 || l > end + gap) {
            n++;  // a new block starts here
            end = r;
        } else {
            end = max(end, r);
        }
    }
    return n;
}

int main() {
    vector<pair<int, int>> buses = {{0, 30}, {5, 20}, {15, 45}, {20, 35}, {30, 50}, {40, 60}, {45, 55}};
    for (bool leaveFirst : {true, false}) {
        vector<int> when;
        int p = peak(buses, leaveFirst, when);
        cout << (leaveFirst ? "half-open, leave first: " : "closed, arrive first: ") << p << " bays, reached at";
        for (int t : when) cout << " " << t;
        cout << "\n";
    }
    // Whole km posts: [3,7] and [8,10] cover posts 3..7 and 8..10, with no missing post between.
    vector<pair<int, int>> posts = {{3, 7}, {8, 10}, {12, 15}};
    cout << "posts as segments (l <= end): " << blocks(posts, 0) << " blocks\n";
    cout << "posts as whole numbers (l <= end + 1): " << blocks(posts, 1) << " blocks\n";
}
