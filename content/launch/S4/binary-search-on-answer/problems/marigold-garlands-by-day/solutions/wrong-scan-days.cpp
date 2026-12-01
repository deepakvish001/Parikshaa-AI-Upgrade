#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every day on which some flower opens, from the earliest, with an
// O(n) count each time. When the answer is a late day that is O(n^2): about 10^10 steps for 10^5 plants.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    vector<long long> b(n);
    for (auto& v : b) cin >> v;
    vector<long long> days(b);
    sort(days.begin(), days.end());
    days.erase(unique(days.begin(), days.end()), days.end());
    long long ans = -1;
    for (long long day : days) {
        long long made = 0, run = 0;
        for (long long v : b) {
            if (v <= day) {
                run++;
                if (run == k) {
                    made++;
                    run = 0;
                }
            } else {
                run = 0;
            }
        }
        if (made >= m) {
            ans = day;
            break;
        }
    }
    cout << ans << '\n';
    return 0;
}
