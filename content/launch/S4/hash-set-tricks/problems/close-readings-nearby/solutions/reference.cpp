#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<long long> a(n + 1, 0);   // a[1..n]; a[0] is not a reading
    for (int i = 1; i <= n; i++) cin >> a[i];
    long long w = t + 1;             // bucket width: 2 readings in 1 bucket differ by at most t
    unordered_map<long long, int> last;   // bucket id -> the latest index that fell into it
    last.reserve(2 * n + 1);
    string ans = "-1";
    for (int j = 1; j <= n; j++) {
        long long b = a[j] / w;
        if (a[j] % w < 0) b--;       // C++ division rounds toward 0; we need rounding down
        int best = 0;
        for (long long nb = b - 1; nb <= b + 1; nb++) {
            auto it = last.find(nb);
            if (it == last.end()) continue;
            int i = it->second;
            if (j - i <= k && llabs(a[i] - a[j]) <= t && i > best) best = i;
        }
        if (best > 0) {
            ans = to_string(best) + " " + to_string(j);   // viz: found
            break;
        }
        last[b] = j;   // viz: keep
    }
    cout << ans << '\n';
    return 0;
}
