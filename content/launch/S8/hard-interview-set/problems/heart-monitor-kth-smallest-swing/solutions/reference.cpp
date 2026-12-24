#include <bits/stdc++.h>
using namespace std;

long long windowsWithin(const vector<int>& a, int limit) {
    int n = a.size(), left = 0;
    deque<int> high, low;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        while (!high.empty() && a[high.back()] <= a[right]) high.pop_back();
        high.push_back(right);
        while (!low.empty() && a[low.back()] >= a[right]) low.pop_back();
        low.push_back(right);
        while (a[high.front()] - a[low.front()] > limit) {
            left++;
            if (high.front() < left) high.pop_front();
            if (low.front() < left) low.pop_front();
        }
        total += right - left + 1;
    }
    return total;
}

int kthSwing(const vector<int>& pulse, long long k) {
    int lo = 0;
    int hi = *max_element(pulse.begin(), pulse.end()) - *min_element(pulse.begin(), pulse.end());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;  // viz: mid
        long long total = windowsWithin(pulse, mid);
        if (total >= k) hi = mid; else lo = mid + 1;  // viz: try
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> pulse(n);
    for (int& x : pulse) cin >> x;
    cout << kthSwing(pulse, k) << '\n';
    return 0;
}
