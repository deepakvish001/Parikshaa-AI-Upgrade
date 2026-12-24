#include <bits/stdc++.h>
using namespace std;

long long countClimbs(const vector<int>& r, int L) {
    vector<int> low, high;
    long long total = 0;
    for (int j = 0; j < (int)r.size(); j++) {
        while (!high.empty() && r[high.back()] < r[j]) high.pop_back();
        int wall = high.empty() ? -1 : high.back();
        while (!low.empty() && r[low.back()] >= r[j]) low.pop_back();
        long long upto = upper_bound(low.begin(), low.end(), j - L + 1) - low.begin();
        long long from = upper_bound(low.begin(), low.end(), wall) - low.begin();
        long long found = max(0LL, upto - from);
        total += found;  // viz: end
        low.push_back(j);
        high.push_back(j);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> r(n);
    for (int& x : r) cin >> x;
    cout << countClimbs(r, L) << '\n';
    return 0;
}
