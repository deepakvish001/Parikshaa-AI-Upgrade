#include <bits/stdc++.h>
using namespace std;

// Bug: the brute force idea in C++. For every player it counts the players with a higher score:
// n * n = 4*10^10 comparisons for n = 200000. Right answers, but far too slow.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long top = *max_element(a.begin(), a.end());
    bool found = false;
    long long second = 0;
    for (int i = 0; i < n; i++) {
        long long higher = 0;
        for (int j = 0; j < n; j++) higher += a[j] > a[i];
        // a[i] is below the top exactly when someone is higher; keep the largest such score
        if (higher > 0 && a[i] < top && (!found || a[i] > second)) {
            second = a[i];
            found = true;
        }
    }
    if (!found) {
        cout << "NONE\n";
        return 0;
    }
    cout << second << ' ' << count(a.begin(), a.end(), second) << '\n';
    return 0;
}
