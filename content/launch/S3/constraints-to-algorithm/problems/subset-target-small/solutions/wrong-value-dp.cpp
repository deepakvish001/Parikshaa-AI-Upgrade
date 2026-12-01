#include <bits/stdc++.h>
using namespace std;

// Bug: the textbook "reachable[s] for every total s up to T" table. It needs T + 1 slots
// and n * T steps; T can be 2 * 10^10, so the table alone needs 20 GB.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    vector<char> reachable(t + 1, 0);
    reachable[0] = 1;
    for (long long x : a)
        for (long long s = t; s >= x; s--)
            if (reachable[s - x]) reachable[s] = 1;
    cout << (reachable[t] ? "YES" : "NO") << '\n';
    return 0;
}
