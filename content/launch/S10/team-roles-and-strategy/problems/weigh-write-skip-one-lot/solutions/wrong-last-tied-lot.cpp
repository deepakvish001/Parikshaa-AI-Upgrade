#include <bits/stdc++.h>
using namespace std;

// a[i], b[i]: weighing and writing minutes of lot i+1. Return {minute, dropped lot}.
pair<int, int> skipOne(const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    vector<int> value(n), after(n + 1, -1000000000);
    int done = 0, rest = 0;
    for (int x : b) rest += x;
    for (int k = 0; k < n; k++) {
        done += a[k];
        value[k] = done + rest;  // viz: split
        rest -= b[k];
    }
    for (int k = n - 1; k >= 0; k--) after[k] = std::max(after[k + 1], value[k]);
    int before = -1000000000, best = INT_MAX, lot = 0;
    for (int j = 0; j < n; j++) {
        int end = std::max({before - b[j], after[j + 1] - a[j], 0});  // viz: drop
        if (end <= best) { best = end; lot = j + 1; }
        before = std::max(before, value[j]);
    }
    return {best, lot};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto [minute, lot] = skipOne(a, b);
    cout << minute << ' ' << lot << '\n';
    return 0;
}
