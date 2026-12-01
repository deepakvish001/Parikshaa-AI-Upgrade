#include <bits/stdc++.h>
using namespace std;

// Walk the road. Every climb first takes a tow; the k biggest climbs so far keep their tows
// (a min-heap of size k). When there are k + 1, the smallest one is paid with energy instead.
int furthestPoint(const vector<long long>& h, long long E, int k) {
    priority_queue<long long, vector<long long>, greater<long long>> tows;
    long long left = E;
    int n = h.size();
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        tows.push(d);  // viz: climb
        if ((int)tows.size() > k) {
            long long small = tows.top();
            tows.pop();
            left -= small;  // viz: pay
            if (left < 0) return i;
        }
    }
    return n - 1;
}

// Energy to reach the last point: every climb, minus the k biggest ones (they get the tows).
long long leastEnergy(const vector<long long>& h, int k) {
    priority_queue<long long, vector<long long>, greater<long long>> top;
    long long total = 0, kept = 0;
    for (size_t i = 0; i + 1 < h.size(); i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        total += d;
        top.push(d);
        kept += d;
        if ((int)top.size() > k) {
            kept -= top.top();
            top.pop();
        }
    }
    return total - kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long E;
    cin >> n >> E >> k;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    cout << furthestPoint(h, E, k) << " " << leastEnergy(h, k) << "\n";
    return 0;
}
