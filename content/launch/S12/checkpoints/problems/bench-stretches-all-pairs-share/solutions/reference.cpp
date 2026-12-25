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
    int left = 0;
    long long total = 0;
    for (int right = 0; right < (int)c.size(); right++) {
        while (true) {
            int coprime = 0;
            for (int d : divisors[c[right]]) coprime += mu[d] * cnt[d];
            if (coprime == 0) break;
            for (int d : divisors[c[left]]) cnt[d]--;
            left++;
        }
        for (int d : divisors[c[right]]) cnt[d]++;
        total += right - left + 1;  // viz: add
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
