#include <bits/stdc++.h>
using namespace std;

// d[i], c[i]: minutes and cut-off of lot i+1. Return the earliest finish of all lots, or -1.
int finishBoth(const vector<int>& d, const vector<int>& c) {
    int n = d.size(), sum = 0;
    vector<pair<int, int>> lots;
    for (int i = 0; i < n; i++) {
        lots.push_back({c[i], d[i]});
        sum += d[i];
    }
    sort(lots.begin(), lots.end());
    vector<char> can(sum + 1, 0);
    can[0] = 1;
    int total = 0;
    for (auto [cut, need] : lots) {
        total += need;
        for (int x = total; x >= 0; x--) {
            bool first = x >= need && x <= cut && can[x - need];  // viz: first
            bool second = total - x <= cut && can[x];  // viz: second
            can[x] = first || second;
        }
    }
    for (int big = (total + 1) / 2; big <= total; big++)
        if (can[big] || can[total - big]) return big;
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), c(n);
    for (int& x : d) cin >> x;
    for (int& x : c) cin >> x;
    cout << finishBoth(d, c) << '\n';
    return 0;
}
