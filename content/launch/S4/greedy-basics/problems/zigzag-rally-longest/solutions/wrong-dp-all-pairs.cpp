#include <bits/stdc++.h>
using namespace std;

// Correct but slow: for every checkpoint, look back at every earlier one. About n^2 / 2 = 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n), up(n, 1), down(n, 1);
    for (int i = 0; i < n; i++) cin >> h[i];
    int best = 1;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (h[j] < h[i]) up[i] = max(up[i], down[j] + 1);
            else if (h[j] > h[i]) down[i] = max(down[i], up[j] + 1);
        }
        best = max(best, max(up[i], down[i]));
    }
    cout << best << "\n";
    return 0;
}
