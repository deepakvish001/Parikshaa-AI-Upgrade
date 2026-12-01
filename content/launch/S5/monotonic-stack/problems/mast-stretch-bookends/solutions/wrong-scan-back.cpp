#include <bits/stdc++.h>
using namespace std;

// For every right end r, walks left while no mast is taller than h[r] and counts the equal ones:
// correct, but on 10^5 equal masts every walk goes back to the start, about 5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (auto& v : h) cin >> v;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        for (int l = r; l >= 0 && h[l] <= h[r]; l--) {
            if (h[l] == h[r]) total++;
        }
    }
    cout << total << '\n';
    return 0;
}
