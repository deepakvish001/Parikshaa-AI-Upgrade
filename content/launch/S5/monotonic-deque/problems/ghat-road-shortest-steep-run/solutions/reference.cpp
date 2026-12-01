#include <bits/stdc++.h>
using namespace std;

// The shortest run l..r with max(h[l..r]) - min(h[l..r]) >= d, or -1.
// Two pointers: for each right end r, move left forward while the run l..r is still steep,
// recording its length each time. hi keeps indices with falling heights (front = highest),
// lo keeps indices with rising heights (front = lowest).
int shortestSteep(const vector<long long>& h, long long d) {
    deque<int> hi, lo;
    int best = -1, l = 0, n = h.size();
    for (int r = 0; r < n; r++) {
        while (!hi.empty() && h[hi.back()] <= h[r]) hi.pop_back();
        hi.push_back(r);
        while (!lo.empty() && h[lo.back()] >= h[r]) lo.pop_back();
        lo.push_back(r);
        while (l <= r && h[hi.front()] - h[lo.front()] >= d) {
            if (best == -1 || r - l + 1 < best) {
                best = r - l + 1;  // viz: record
            }
            if (hi.front() == l) hi.pop_front();
            if (lo.front() == l) lo.pop_front();
            l++;  // viz: shrink
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    cout << shortestSteep(h, d) << '\n';
    return 0;
}
