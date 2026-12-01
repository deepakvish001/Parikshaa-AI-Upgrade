#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: every window is added again from scratch. With n = 2 * 10^5
// and k = 10^5 that is about 10^5 windows of 10^5 days, 10^10 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    string out;
    for (int s = 0; s + k <= n; s++) {
        long long total = 0;
        for (int j = s; j < s + k; j++) total += d[j];
        if (s > 0) out += ' ';
        out += to_string(total);
    }
    cout << out << "\n";
    return 0;
}
