#include <bits/stdc++.h>
using namespace std;

// Return the number of friendly blocks.
long long friendlyStretches(const vector<int>& c) {
    int top = *max_element(c.begin(), c.end()) + 1;
    vector<int> mu(top, 0), cnt(top, 0);
    vector<vector<int>> divisors(top);
    if (top > 1) mu[1] = 1;
    for (int d = 1; d < top; d++) {
        for (int m = 2 * d; m < top; m += d) mu[m] -= mu[d];
        if (mu[d])
            for (int m = d; m < top; m += d) divisors[m].push_back(d);
    }
    long long total = 0;
    int n = c.size();
    for (int l = 0; l < n; l++) {
        int r = l;
        for (; r < n; r++) {
            int coprime = 0;
            for (int d : divisors[c[r]]) coprime += mu[d] * cnt[d];
            if (coprime != 0) break;
            for (int d : divisors[c[r]]) cnt[d]++;
        }
        total += r - l;
        for (int i = l; i < r; i++)
            for (int d : divisors[c[i]]) cnt[d]--;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << friendlyStretches(c) << '\n';
    return 0;
}
