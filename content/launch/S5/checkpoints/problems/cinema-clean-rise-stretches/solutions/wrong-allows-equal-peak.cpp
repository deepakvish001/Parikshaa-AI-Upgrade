#include <bits/stdc++.h>
using namespace std;

// Return the number of clean rises.
long long cleanRises(const vector<int>& sold) {
    vector<int> high, low;
    long long total = 0;
    for (int j = 0; j < (int)sold.size(); j++) {
        int x = sold[j];
        while (!high.empty() && sold[high.back()] <= x) high.pop_back();
        int limit = high.empty() ? -1 : high.back();
        high.push_back(j);
        while (!low.empty() && sold[low.back()] >= x) low.pop_back();
        low.push_back(j);
        total += (low.end() - 1) - upper_bound(low.begin(), low.end() - 1, limit);  // viz: day
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> sold(n);
    for (int& x : sold) cin >> x;
    cout << cleanRises(sold) << '\n';
    return 0;
}
