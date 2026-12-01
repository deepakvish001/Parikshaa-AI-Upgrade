#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long s;
        cin >> n >> s;
        vector<long long> a(n), b(n);
        for (auto &x : a) cin >> x;
        for (auto &x : b) cin >> x;
        // The whole test is read before the scan, so the break below is safe.
        long long diya = 0, aarav = s;
        int day = -1;
        for (int i = 0; i < n; i++) {
            diya += a[i];
            aarav += b[i];                                                     // viz: day
            if (diya >= aarav) {   // "catches up" means at least as much: >=, not >
                day = i + 1;
                break;
            }
        }
        out += to_string(day) + "\n";                                          // viz: answer
    }
    cout << out;
    return 0;
}
