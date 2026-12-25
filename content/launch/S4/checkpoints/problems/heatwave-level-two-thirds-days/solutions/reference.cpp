#include <bits/stdc++.h>
using namespace std;

bool possible(int k, const vector<int>& t, int v) {
    int now = 0, old = 0, low = 0;
    for (int j = 0; j < (int)t.size(); j++) {
        now += t[j] >= v ? 1 : -2;
        if (j >= k) {
            old += t[j - k] >= v ? 1 : -2;
            low = std::min(low, old);
        }
        if (j >= k - 1) {
            if (now >= low) return true;  // viz: test
        }
    }
    return false;
}

int heatLevel(int n, int k, const vector<int>& t) {
    int lo = 1, hi = 1000000;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (possible(k, t, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << heatLevel(n, k, t) << '\n';
    return 0;
}
