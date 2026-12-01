#include <bits/stdc++.h>
using namespace std;

// Greedy check: walk the row and keep the run of open flowers next to each other.
// Every time the run reaches k, tie a garland and start a new run. Stop at m garlands.
long long garlands_by(const vector<long long>& b, long long k, long long m, long long day) {
    long long made = 0, run = 0;
    for (long long v : b) {
        if (v <= day) {
            run++;
            if (run == k) {
                made++;
                run = 0;
                if (made == m) break;
            }
        } else {
            run = 0;
        }
    }
    return made;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    vector<long long> b(n);
    for (auto& v : b) cin >> v;
    if (m * k > n) {   // not enough plants even when every flower is open; m * k needs 64 bits
        cout << -1 << '\n';
        return 0;
    }
    // First true: the smallest day on which m garlands can be made.
    long long lo = *min_element(b.begin(), b.end()), hi = *max_element(b.begin(), b.end());
    long long ans = -1;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long made = garlands_by(b, k, m, mid);
        if (made >= m) {
            ans = mid;   // viz: works
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: fails
        }
    }
    cout << ans << '\n';   // viz: answer
    return 0;
}
