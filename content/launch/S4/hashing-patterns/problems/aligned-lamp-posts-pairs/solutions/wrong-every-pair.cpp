#include <bits/stdc++.h>
using namespace std;

// Slow idea: checks every pair i < j directly. Correct, but about 2 * 10^10 pair checks when
// n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> p(n);
    for (auto &q : p) cin >> q.first >> q.second;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            bool line = p[i].first == p[j].first || p[i].second == p[j].second;
            if (line && p[i] != p[j]) pairs++;
        }
    }
    cout << pairs << "\n";
    return 0;
}
