#include <bits/stdc++.h>
using namespace std;

// Guess from the samples: "sort, and the answer is the largest gap between 2 neighbours".
// But only the gaps inside a pair (h[0]-h[1], h[2]-h[3], ...) count; the gap between
// 2 pairs is never inside any pair.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> h(2 * n);
        for (auto& x : h) cin >> x;
        sort(h.begin(), h.end());
        int best = 0;
        for (int i = 0; i + 1 < 2 * n; i++) best = max(best, h[i + 1] - h[i]);
        out += to_string(best) + "\n";
    }
    cout << out;
    return 0;
}
