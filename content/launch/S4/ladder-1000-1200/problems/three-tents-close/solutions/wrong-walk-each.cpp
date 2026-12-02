#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every pair of outer sites i < k it checks the distance and
// adds the k - i - 1 sites in between. When every site is within d of every other, that is
// about n^2 / 2 = 2 * 10^10 pairs for n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    long long ans = 0;
    for (int i = 0; i < n; i++) {
        for (int k = i + 2; k < n; k++) {
            if (x[k] - x[i] > d) break;
            ans += k - i - 1;
        }
    }
    cout << ans << "\n";
    return 0;
}
