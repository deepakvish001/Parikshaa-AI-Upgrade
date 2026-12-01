#include <bits/stdc++.h>
using namespace std;

// Bug (speed): recomputes every window from scratch with max_element and min_element. Each
// answer is right, but that is about 2 * (n - k + 1) * k element visits: 5 * 10^9 when
// n = 10^5 and k = 5 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string out;
    for (int s = 0; s + k <= n; s++) {
        long long hi = *max_element(a.begin() + s, a.begin() + s + k);
        long long lo = *min_element(a.begin() + s, a.begin() + s + k);
        out += to_string(hi - lo);
        out += (s + k == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
