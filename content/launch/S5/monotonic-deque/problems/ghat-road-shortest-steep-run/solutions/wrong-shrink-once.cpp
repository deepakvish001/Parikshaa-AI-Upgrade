#include <bits/stdc++.h>
using namespace std;

int shortestSteep(const vector<long long>& h, long long d) {
    deque<int> hi, lo;
    int best = -1, l = 0, n = h.size();
    for (int r = 0; r < n; r++) {
        while (!hi.empty() && h[hi.back()] <= h[r]) hi.pop_back();
        hi.push_back(r);
        while (!lo.empty() && h[lo.back()] >= h[r]) lo.pop_back();
        lo.push_back(r);
        if (l <= r && h[hi.front()] - h[lo.front()] >= d) {  // bug: if, not while: the left end moves at most one step per r
            if (best == -1 || r - l + 1 < best) best = r - l + 1;
            if (hi.front() == l) hi.pop_front();
            if (lo.front() == l) lo.pop_front();
            l++;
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
