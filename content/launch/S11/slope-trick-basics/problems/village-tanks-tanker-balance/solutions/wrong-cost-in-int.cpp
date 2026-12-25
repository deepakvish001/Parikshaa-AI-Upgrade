#include <bits/stdc++.h>
using namespace std;

long long tankerCost(const vector<int>& lo, const vector<int>& hi, const vector<int>& g) {
    int n = lo.size();
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) low += lo[i], high += hi[i];
    if (low > 0 || high < 0) return -1;
    const long long huge = 1000000000000LL;
    typedef pair<long long, long long> P;
    priority_queue<P> left;
    priority_queue<P, vector<P>, greater<P>> right;
    left.push({0, huge});
    right.push({0, huge});
    long long al = 0, ar = 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        al += lo[i];
        ar += hi[i];
        if (i == n - 1) break;
        long long road = g[i];
        left.push({-al, road});
        while (road > 0) {
            auto [key, w] = left.top();
            left.pop();
            long long x = key + al, take = min(w, road);
            best += take * x;  // viz: move
            road -= take;
            right.push({x - ar, take});
            if (w > take) left.push({key, w - take});
        }
        road = g[i];
        right.push({-ar, road});
        while (road > 0) {
            auto [key, w] = right.top();
            right.pop();
            long long x = key + ar, take = min(w, road);
            best -= take * x;  // viz: back
            road -= take;
            left.push({x - al, take});
            if (w > take) right.push({key, w - take});
        }
    }
    while (!left.empty()) {
        best += left.top().second * max(0LL, left.top().first + al);
        left.pop();
    }
    while (!right.empty()) {
        best += right.top().second * max(0LL, -(right.top().first + ar));
        right.pop();
    }
    return (long long)best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lo(n), hi(n), g(n - 1);
    for (int& v : lo) cin >> v;
    for (int& v : hi) cin >> v;
    for (int& v : g) cin >> v;
    cout << tankerCost(lo, hi, g) << '\n';
    return 0;
}
