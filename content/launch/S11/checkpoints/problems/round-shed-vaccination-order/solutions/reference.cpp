#include <bits/stdc++.h>
using namespace std;

// Return the smallest total number of minutes.
long long leastMinutes(const vector<int>& t, const vector<int>& l, const vector<int>& r) {
    int n = t.size();
    long long total = 0;
    for (int x : t) total += x;
    bool forward = true, backward = true;
    int gap = INT_MAX;
    for (int i = 0; i < n; i++) {
        int j = (i + 1) % n;
        int first = l[j], second = r[i];
        total += std::min(first, second);  // viz: pair
        if (first >= second) forward = false;
        if (second >= first) backward = false;
        gap = std::min(gap, abs(first - second));
    }
    if (forward || backward) total += gap;
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), l(n), r(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> l[i] >> r[i];
    cout << leastMinutes(t, l, r) << '\n';
    return 0;
}
