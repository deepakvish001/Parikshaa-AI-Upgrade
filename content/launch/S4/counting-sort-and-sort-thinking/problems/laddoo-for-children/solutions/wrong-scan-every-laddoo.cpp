#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each child, from the least hungry, it scans the sorted laddoos from the
// start for the smallest one not yet given that is big enough. Each scan can pass up to m laddoos,
// so about n * m / 2 = 2 * 10^10 steps for 2 * 10^5 children and 2 * 10^5 laddoos.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n), s(m);
    for (auto &v : h) cin >> v;
    for (auto &v : s) cin >> v;
    sort(h.begin(), h.end());
    sort(s.begin(), s.end());
    vector<char> used(m, 0);
    int fed = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            if (!used[j] && s[j] >= h[i]) {
                used[j] = 1;
                fed++;
                break;
            }
        }
    }
    cout << fed << '\n';
    return 0;
}
