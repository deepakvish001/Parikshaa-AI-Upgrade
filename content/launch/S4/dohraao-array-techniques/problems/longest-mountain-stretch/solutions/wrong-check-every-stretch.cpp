#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: it tries every stretch l..r (about n^2 / 2 = 5 * 10^9 of them
// for n = 10^5) and walks through each one to see if it climbs, then drops. On 1 long climb the
// walks themselves are long too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    int best = 0;
    for (int l = 0; l < n; l++) {
        for (int r = l + 2; r < n; r++) {
            int j = l;
            while (j < r && h[j + 1] > h[j]) j++;
            int peak = j;
            while (j < r && h[j + 1] < h[j]) j++;
            if (j == r && peak > l && peak < r) best = max(best, r - l + 1);
        }
    }
    cout << best << "\n";
    return 0;
}
