#include <bits/stdc++.h>
using namespace std;

// The least cost when slab 1 is v high.
long long costAt(long long v, int n, const vector<long long>& height, const vector<long long>& gap) {
    // bend points: left holds point + off, right holds point - off
    priority_queue<long long> left(less<long long>(), vector<long long>(n + 1, v));
    priority_queue<long long, vector<long long>, greater<long long>> right(greater<long long>(), vector<long long>(n + 1, v));
    long long off = 0, total = llabs(v - height[0]);
    for (int i = 1; i < n; i++) {
        off += gap[i - 1];
        long long a = height[i];
        left.push(a + off);
        long long top = left.top() - off;
        left.pop();
        right.push(top - off);
        right.push(a - off);
        long long low = right.top() + off;
        right.pop();
        left.push(low + off);
        total += top - low;
    }
    off += gap[n - 1];
    while (!left.empty() && left.top() - off > v) {
        total += left.top() - off - v;
        left.pop();
    }
    while (!right.empty() && right.top() + off < v) {
        total += v - right.top() - off;
        right.pop();
    }
    return total;
}

// height[i] and gap[i] belong to slab i + 1, for i = 0..n-1. Return the least cost.
long long ringCost(int n, const vector<long long>& height, const vector<long long>& gap) {
    long long lo = *min_element(height.begin(), height.end());
    long long hi = *max_element(height.begin(), height.end());
    if (n <= 200) {
        long long best = LLONG_MAX;
        for (long long h : height) best = min(best, costAt(h, n, height, gap));
        return best;
    }
    while (lo < hi) {
        long long mid = (lo + hi) / 2;  // viz: try
        if (costAt(mid, n, height, gap) <= costAt(mid + 1, n, height, gap)) hi = mid;
        else lo = mid + 1;
    }
    return costAt(lo, n, height, gap);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> height(n), gap(n);
    for (auto& x : height) cin >> x;
    for (auto& x : gap) cin >> x;
    cout << ringCost(n, height, gap) << '\n';
    return 0;
}
