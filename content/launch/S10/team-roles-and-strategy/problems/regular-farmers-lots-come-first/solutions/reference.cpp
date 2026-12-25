#include <bits/stdc++.h>
using namespace std;

// d[i], c[i], r[i]: minutes, cut-off and regular flag of lot i+1. Return the count, or -1.
int mostSold(const vector<int>& d, const vector<int>& c, const vector<int>& r) {
    int n = d.size();
    vector<array<int, 3>> lots(n);
    for (int i = 0; i < n; i++) lots[i] = {c[i], d[i], r[i]};
    sort(lots.begin(), lots.end());
    priority_queue<int> optional;
    long long total = 0;
    int kept = 0;
    for (auto [cut, need, regular] : lots) {
        total += need;
        kept++;
        if (regular == 0) optional.push(need);
        while (total > cut) {  // viz: check
            if (optional.empty()) return -1;
            total -= optional.top();
            optional.pop();
            kept--;
        }
    }
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n), c(n), r(n);
    for (int& x : d) cin >> x;
    for (int& x : c) cin >> x;
    for (int& x : r) cin >> x;
    cout << mostSold(d, c, r) << '\n';
    return 0;
}
