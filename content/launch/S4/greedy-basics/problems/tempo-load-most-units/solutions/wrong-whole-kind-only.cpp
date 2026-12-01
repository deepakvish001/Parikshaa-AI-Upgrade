#include <bits/stdc++.h>
using namespace std;

// Mistake: the right order (heaviest crates first), but it loads a kind only when all of its
// crates fit, and skips it otherwise. Loading only some crates of a kind is allowed, so the
// free slots are wasted on lighter crates or left empty.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long cap;
    cin >> m >> cap;
    vector<array<long long, 2>> kinds(m);
    for (int i = 0; i < m; i++) cin >> kinds[i][1] >> kinds[i][0];
    sort(kinds.begin(), kinds.end(), [](const array<long long, 2>& a, const array<long long, 2>& b) {
        return a[0] > b[0];
    });
    long long left = cap, total = 0;
    for (const auto& kd : kinds) {
        if (kd[1] <= left) {
            total += kd[1] * kd[0];
            left -= kd[1];
        }
    }
    cout << total << "\n";
    return 0;
}
