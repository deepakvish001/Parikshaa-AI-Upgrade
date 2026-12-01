#include <bits/stdc++.h>
using namespace std;

// Mistake: takes the longest stretch with a climb part OR a drop part, so a road that only
// climbs (or only drops) is counted. The statement needs both parts, each at least 1 step.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<int> up(n, 0), down(n, 0);
    for (int i = 1; i < n; i++)
        if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--)
        if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
    int best = 0;
    for (int i = 0; i < n; i++)
        if (up[i] > 0 || down[i] > 0) best = max(best, up[i] + down[i] + 1);
    cout << best << "\n";
    return 0;
}
