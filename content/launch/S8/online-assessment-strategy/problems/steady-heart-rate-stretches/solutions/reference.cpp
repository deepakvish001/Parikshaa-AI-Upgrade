#include <bits/stdc++.h>
using namespace std;

// Return how many stretches of at least m readings have max - min <= d.
long long calmStretches(const vector<int>& a, int d, int m) {
    deque<int> high, low;
    int left = 0;
    long long total = 0;
    for (int right = 0; right < (int)a.size(); right++) {
        int x = a[right];
        while (!high.empty() && a[high.back()] <= x) high.pop_back();
        high.push_back(right);
        while (!low.empty() && a[low.back()] >= x) low.pop_back();
        low.push_back(right);
        while (a[high.front()] - a[low.front()] > d) {
            left++;
            if (high.front() < left) high.pop_front();
            if (low.front() < left) low.pop_front();
        }
        total += max(0, right - left + 2 - m);  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, m;
    cin >> n >> d >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << calmStretches(a, d, m) << '\n';
    return 0;
}
