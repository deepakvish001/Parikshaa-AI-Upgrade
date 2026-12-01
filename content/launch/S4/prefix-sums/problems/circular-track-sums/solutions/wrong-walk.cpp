#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    for (int t = 0; t < q; t++) {
        long long s, k;
        cin >> s >> k;
        // Correct but too slow: walks all k stops one by one, up to 10^9 steps for one query.
        long long answer = 0;
        int stall = (int)s - 1;
        for (long long j = 0; j < k; j++) {
            answer += v[stall];
            stall++;
            if (stall == n) stall = 0;
        }
        cout << answer << '\n';
    }
    return 0;
}
