#include <bits/stdc++.h>
using namespace std;

int bestRate(int n, const vector<int>& w, const vector<int>& t) {
    int low = 0, high = 1000000;
    while (low < high) {
        int mid = low + (high - low + 1) / 2;
        long long carried = 100LL * w[0] - (long long)mid * t[0];
        long long left = n > 1 ? 0 : carried;
        for (int i = 1; i < n; i++) {
            long long score = 100LL * w[i] - (long long)mid * t[i];
            long long before = carried;
            carried = max(carried, left) + score;
            left = before;
        }
        long long best = max(carried, left);
        if (best >= 0) low = mid;  // viz: test
        else high = mid - 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), t(n);
    for (int& x : w) cin >> x;
    for (int& x : t) cin >> x;
    cout << bestRate(n, w, t) << '\n';
    return 0;
}
