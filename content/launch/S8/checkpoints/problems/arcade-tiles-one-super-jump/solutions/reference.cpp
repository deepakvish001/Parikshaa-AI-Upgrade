#include <bits/stdc++.h>
using namespace std;

// Return the largest score from tile 1 to tile n with one super jump.
long long bestScore(int k, const vector<int>& point) {
    int n = point.size();
    const long long low = -1000000000000000000LL;
    vector<long long> fr(n, low), used(n, low);
    fr[0] = point[0];
    deque<int> freeQ = {0}, usedQ = {0};
    long long top = point[0];
    for (int i = 1; i < n; i++) {
        if (!freeQ.empty() && freeQ.front() < i - k) freeQ.pop_front();
        if (!usedQ.empty() && usedQ.front() < i - k) usedQ.pop_front();
        if (!freeQ.empty()) fr[i] = fr[freeQ.front()] + point[i];
        long long best = top;
        if (!usedQ.empty()) best = max(best, used[usedQ.front()]);
        used[i] = best + point[i];  // viz: tile
        top = max(top, fr[i]);
        while (!freeQ.empty() && fr[freeQ.back()] <= fr[i]) freeQ.pop_back();
        freeQ.push_back(i);
        while (!usedQ.empty() && used[usedQ.back()] <= used[i]) usedQ.pop_back();
        usedQ.push_back(i);
    }
    return max(fr[n - 1], used[n - 1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> point(n);
    for (int& x : point) cin >> x;
    cout << bestScore(k, point) << '\n';
    return 0;
}
