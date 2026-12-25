#include <bits/stdc++.h>
using namespace std;

// |h[i] - h[i + 1]| <= g[i], and g[n - 1] is for the last and first plot. Return the cost.
long long ringCost(const vector<int>& a, const vector<int>& g) {
    int n = a.size();
    auto costWithFirst = [&](long long t) {
        priority_queue<long long> left(less<long long>(), vector<long long>(n, t));
        priority_queue<long long, vector<long long>, greater<long long>> right(greater<long long>(), vector<long long>(n, t));
        long long widen = 0; int base = llabs(t - a[0]);
        for (int i = 1; i < n; i++) {
            widen += g[i - 1];
            long long x = a[i], low = left.top() - widen, high = right.top() + widen;
            if (x < low) {
                base += low - x;
                left.pop();
                left.push(x + widen);
                left.push(x + widen);
                right.push(low - widen);
            } else if (x > high) {
                base += x - high;
                right.pop();
                right.push(x - widen);
                right.push(x - widen);
                left.push(high + widen);
            } else {
                left.push(x + widen);
                right.push(x - widen);
            }
        }
        long long y = std::min(std::max(left.top() - widen, t - g[n - 1]), t + g[n - 1]);
        while (!left.empty() && left.top() - widen > y) {
            base += left.top() - widen - y;
            left.pop();
        }
        while (!right.empty() && right.top() + widen < y) {
            base += y - right.top() - widen;
            right.pop();
        }
        return (long long)base;
    };
    long long lo = *min_element(a.begin(), a.end()), hi = *max_element(a.begin(), a.end());
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (costWithFirst(mid) <= costWithFirst(mid + 1))  // viz: probe
            hi = mid;
        else
            lo = mid + 1;
    }
    return costWithFirst(lo);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), g(n);
    for (int& v : a) cin >> v;
    for (int& v : g) cin >> v;
    cout << ringCost(a, g) << '\n';
    return 0;
}
