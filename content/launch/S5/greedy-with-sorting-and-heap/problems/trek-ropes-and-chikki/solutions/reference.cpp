#include <bits/stdc++.h>
using namespace std;

// Walk from camp 0. A climb of d metres needs one rope or d units of energy.
// Put every climb on a rope for now. When there are more climbs than ropes,
// the SMALLEST roped climb is paid with energy instead: it is the cheapest one to pay.
int farthestCamp(const vector<long long>& h, int ropes, long long energy) {
    priority_queue<long long, vector<long long>, greater<long long>> roped;  // min-heap of roped climbs
    int n = h.size();
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;  // going down or level is free
        roped.push(d);  // viz: push
        if ((int)roped.size() > ropes) {
            long long small = roped.top();
            roped.pop();
            energy -= small;  // viz: pay
            if (energy < 0) {
                return i;  // viz: stuck
            }
        }
    }
    return n - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        long long e;
        cin >> n >> k >> e;
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        out += to_string(farthestCamp(h, k, e));
        out += '\n';
    }
    cout << out;
    return 0;
}
