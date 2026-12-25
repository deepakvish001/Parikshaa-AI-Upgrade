#include <bits/stdc++.h>
using namespace std;

long long mostEarned(int k, const vector<int>& x, const vector<int>& y) {
    int h = y[0] > x[0], left = k;
    long long total = max(x[0], y[0]);
    for (size_t i = 1; i < x.size(); i++) {
        int here = h ? y[i] : x[i], there = h ? x[i] : y[i];
        if (left > 0 && there > 2 * here) h = 1 - h, left--;
        else total += here;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), y(n);
    for (int& v : x) cin >> v;
    for (int& v : y) cin >> v;
    cout << mostEarned(k, x, y) << '\n';
    return 0;
}
