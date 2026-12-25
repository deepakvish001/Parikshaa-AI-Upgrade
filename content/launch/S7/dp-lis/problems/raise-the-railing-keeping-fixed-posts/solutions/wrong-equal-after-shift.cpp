#include <bits/stdc++.h>
using namespace std;

// The smallest number of posts to recut, or -1.
int fewestRecuts(int n, int g, const vector<int>& a, const vector<int>& f) {
    long long low = LLONG_MIN;
    int kept = 0;
    vector<long long> waiting, ends;
    for (int i = 0; i <= n; i++) {
        long long here = i < n ? a[i] - 1LL * i * g : LLONG_MAX;
        if (i < n && !f[i]) {
            waiting.push_back(here);  // viz: wait
            continue;
        }
        if (here < low) return -1;
        ends.clear();
        for (long long x : waiting) {
            if (x < low || x > here) continue;
            auto it = lower_bound(ends.begin(), ends.end(), x);
            if (it == ends.end()) ends.push_back(x);
            else *it = x;
        }
        kept += (int)ends.size() + (i < n);  // viz: close
        low = here;
        waiting.clear();
    }
    return n - kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g;
    cin >> n >> g;
    vector<int> a(n), f(n);
    for (int& x : a) cin >> x;
    for (int& x : f) cin >> x;
    cout << fewestRecuts(n, g, a, f) << '\n';
    return 0;
}
