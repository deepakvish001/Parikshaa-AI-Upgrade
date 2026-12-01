#include <bits/stdc++.h>
using namespace std;

// Wrong: stops at a stall only if the money stays at least 0, and never takes a stop back.
// One big early purchase can block many small ones later.
int mostStops(long long money, const vector<long long>& gains) {
    int stops = 0;
    for (long long g : gains) {
        if (money + g >= 0) {
            money += g;
            stops++;
        }
    }
    return stops;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long m;
        cin >> n >> m;
        vector<long long> gains(n);
        for (auto& x : gains) cin >> x;
        cout << mostStops(m, gains) << '\n';
    }
    return 0;
}
