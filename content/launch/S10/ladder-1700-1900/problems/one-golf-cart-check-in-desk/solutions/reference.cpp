#include <bits/stdc++.h>
using namespace std;

long long lastArrival(int n, const vector<int>& a, const vector<int>& b) {
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return b[x] > b[y]; });
    vector<long long> reach(n), after(n + 1, 0);
    long long clock = 0;
    for (int j = 0; j < n; j++) {
        clock += a[order[j]];
        reach[j] = clock + b[order[j]];
    }
    for (int j = n - 1; j >= 0; j--) after[j] = std::max(after[j + 1], reach[j]);
    long long best = LLONG_MAX, before = 0;
    for (int j = 0; j < n; j++) {
        long long last = std::max({clock, before, after[j + 1] - a[order[j]]});
        if (last < best) best = last;  // viz: try
        before = std::max(before, reach[j]);  // viz: keep
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << lastArrival(n, a, b) << '\n';
    return 0;
}
