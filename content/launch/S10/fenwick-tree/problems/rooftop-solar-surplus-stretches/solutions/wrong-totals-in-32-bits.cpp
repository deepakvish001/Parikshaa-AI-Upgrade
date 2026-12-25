#include <bits/stdc++.h>
using namespace std;

// balance[0] is day 1. Return the number of good periods.
long long surplusStretches(int n, int L, const vector<int>& balance) {
    vector<int> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
    vector<long long> values(total.begin(), total.end());
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    int size = values.size();
    vector<int> tree(size + 1, 0);
    auto place = [&](long long v) { return int(lower_bound(values.begin(), values.end(), v) - values.begin()) + 1; };
    long long found = 0;
    for (int j = L; j <= n; j++) {
        for (int at = place(total[j - L]); at <= size; at += at & -at) tree[at]++;
        for (int at = place(total[j]) - 1; at > 0; at -= at & -at) found += tree[at];  // viz: day
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> balance(n);
    for (int& x : balance) cin >> x;
    cout << surplusStretches(n, L, balance) << '\n';
    return 0;
}
