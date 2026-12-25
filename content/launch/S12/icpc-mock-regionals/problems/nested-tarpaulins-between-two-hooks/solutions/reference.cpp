#include <bits/stdc++.h>
using namespace std;

// Peg i is at (x[i], y[i]). Return the length of the longest nest.
int longestNest(long long L, const vector<long long>& x, const vector<long long>& y) {
    int n = x.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int i, int j) {
        long long first = x[i] * y[j], second = x[j] * y[i];
        if (first != second) return first < second;
        return (L - x[i]) * y[j] > (L - x[j]) * y[i];
    });
    auto lower = [&](int i, int j) { return (L - x[i]) * y[j] < (L - x[j]) * y[i]; };
    vector<int> tails;
    for (int i : order) {
        auto at = lower_bound(tails.begin(), tails.end(), i, lower);
        if (at == tails.end()) tails.push_back(i);  // viz: place
        else *at = i;
    }
    return tails.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << longestNest(L, x, y) << '\n';
    return 0;
}
