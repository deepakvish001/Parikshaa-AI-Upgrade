#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long cap;
    cin >> m >> cap;
    // Each kind is {kilos per crate, crates}.
    vector<array<long long, 2>> kinds(m);
    for (int i = 0; i < m; i++) cin >> kinds[i][1] >> kinds[i][0];
    // The heaviest crates first: each slot of the tempo gets the most kilos it can.
    sort(kinds.begin(), kinds.end(), [](const array<long long, 2>& a, const array<long long, 2>& b) {
        return a[0] > b[0];
    });
    long long left = cap;  // free crate slots in the tempo
    long long total = 0;   // up to 10^9 crates * 10^6 kilos = 10^15: 64-bit
    for (const auto& kd : kinds) {
        long long u = kd[0], c = kd[1];
        if (left == 0) {
            break;  // viz: full
        }
        long long take = min(c, left);
        total += take * u;
        left -= take;  // viz: load
    }
    cout << total << "\n";
    return 0;
}
