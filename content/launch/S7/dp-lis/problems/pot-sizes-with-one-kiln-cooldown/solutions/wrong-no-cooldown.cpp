#include <bits/stdc++.h>
using namespace std;

// The largest number of pots with at most one cool-down.
int mostPots(int n, const vector<int>& s) {
    vector<int> after(n + 1, 0), ends;
    for (int i = n - 1; i >= 0; i--) {
        auto it = lower_bound(ends.begin(), ends.end(), -s[i]);
        if (it == ends.end()) ends.push_back(-s[i]);
        else *it = -s[i];
        after[i] = ends.size();
    }
    ends.clear();
    int best = after[0];
    for (int i = 0; i < n; i++) {
        auto it = lower_bound(ends.begin(), ends.end(), s[i]);
        if (it == ends.end()) ends.push_back(s[i]);
        else *it = s[i];
        best = max(best, (int)ends.size() + after[i + 1]);  // viz: cut
    }
    return after[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << mostPots(n, s) << '\n';
    return 0;
}
