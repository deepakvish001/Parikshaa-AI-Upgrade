#include <bits/stdc++.h>
using namespace std;

static int daysNeeded(const vector<int>& a, int d, long long w, long long limit) {
    int days = 1;
    long long today = 0;
    for (int stretch : a) {
        if (today + stretch > limit) {
            days++;
            today = w;
            if (today + stretch > limit) return d + 1;
        }
        today += stretch;
    }
    return days;
}

// Return the smallest daily limit that finishes the tour in at most d days.
long long smallestLimit(const vector<int>& a, int d, long long w) {
    long long low = 0, high = 0;
    int total = 0;
    for (int stretch : a) {
        low = std::max<long long>(low, stretch);
        total += stretch;
    }
    high = total;
    while (low < high) {
        long long mid = (low + high) / 2;
        int days = daysNeeded(a, d, w, mid);  // viz: try
        if (days <= d) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    long long w;
    cin >> n >> d >> w;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << smallestLimit(a, d, w) << '\n';
    return 0;
}
