#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every window it builds a fresh set of its k songs. That is
// (n - k + 1) * k insertions: about 10^10 for n = 2 * 10^5 and k = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    long long good = 0;
    for (int s = 0; s + k <= n; s++) {
        unordered_set<int> songs;
        for (int j = s; j < s + k; j++) songs.insert(a[j]);
        if ((int)songs.size() == d) good++;
    }
    cout << good << '\n';
    return 0;
}
