#include <bits/stdc++.h>
using namespace std;

// Two pointers: for each right end r, move the left end l up while the run l..r costs too much.
// The cost is (tallest house in l..r) * (r - l + 1). dq holds indexes with falling heights, so the
// tallest house of the current run is always h[dq.front()].
pair<int, int> longestRun(const vector<long long>& h, long long budget) {
    int n = h.size();
    deque<int> dq;
    int bestLen = 0, bestStart = 0;
    int l = 0;
    for (int r = 0; r < n; r++) {
        while (!dq.empty() && h[dq.back()] <= h[r]) dq.pop_back();
        dq.push_back(r);
        while (l <= r && h[dq.front()] * (long long)(r - l + 1) > budget) {
            if (dq.front() == l) {
                dq.pop_front();  // viz: drop
            }
            l++;  // viz: shrink
        }
        if (r - l + 1 > bestLen) {
            bestLen = r - l + 1;
            bestStart = l + 1;  // viz: best
        }
    }
    return {bestLen, bestStart};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long budget;
    cin >> n >> budget;
    vector<long long> h(n);
    for (auto& v : h) cin >> v;
    pair<int, int> res = longestRun(h, budget);
    cout << res.first << " " << res.second << "\n";
    return 0;
}
