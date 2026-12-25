#include <bits/stdc++.h>
using namespace std;

// come and go are 0-indexed. Fill low and high with indexes counted from 1; return false if there is no explanation.
bool possibleReadings(int n, long long a, long long b, const vector<long long>& come, const vector<long long>& go, vector<int>& low, vector<int>& high) {
    for (int i = 0; i < n; i++)
        if (go[i] - come[i] < a || go[i] - come[i] > b) return false;
    vector<int> right(n, n - 1), left(n, 0);
    for (int i = n - 2; i >= 0; i--)
        right[i] = go[i] - come[i + 1] >= a ? right[i + 1] : i;  // viz: right
    for (int i = 1; i < n; i++)
        left[i] = go[i] - come[i - 1] <= b ? left[i - 1] : i;
    for (int i = 0; i < n; i++) {
        int first = lower_bound(go.begin(), go.end(), come[i] + a) - go.begin();
        int last = upper_bound(go.begin(), go.end(), come[i] + b) - go.begin() - 1;
        low[i] = std::max(left[i], first) + 1;
        high[i] = std::min(right[i], last) + 1;  // viz: ans
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long a, b;
    cin >> n >> a >> b;
    vector<long long> come(n), go(n);
    for (auto& x : come) cin >> x;
    for (auto& x : go) cin >> x;
    vector<int> low(n), high(n);
    if (!possibleReadings(n, a, b, come, go, low, high)) {
        cout << -1 << '\n';
    } else {
        for (int i = 0; i < n; i++) cout << low[i] << ' ' << high[i] << '\n';
    }
    return 0;
}
