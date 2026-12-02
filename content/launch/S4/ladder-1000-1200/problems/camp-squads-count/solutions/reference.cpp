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
        long long x;
        cin >> n >> x;
        vector<long long> s(n);
        for (auto &v : s) cin >> v;
        sort(s.begin(), s.end(), greater<long long>());
        // Strongest first: the player just added is the weakest of the squad being built.
        long long squads = 0, size = 0;  // size * v can reach 2 * 10^14: 64 bits
        for (int i = 0; i < n; i++) {
            long long v = s[i];
            size++;  // viz: join
            if (size * v >= x) {
                squads++;
                size = 0;  // viz: squad
            }
        }
        out += to_string(squads) + "\n";
    }
    cout << out;
    return 0;
}
