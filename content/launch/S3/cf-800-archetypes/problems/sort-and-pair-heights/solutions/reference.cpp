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
        cin >> n;
        vector<int> h(2 * n);
        for (auto& x : h) cin >> x;
        sort(h.begin(), h.end());
        int best = 0;
        // Pair neighbours in sorted order: (h[0], h[1]), (h[2], h[3]), ...
        for (int i = 0; i < 2 * n; i += 2) {
            int d = h[i + 1] - h[i];                                           // viz: pair
            best = max(best, d);
        }
        out += to_string(best) + "\n";                                         // viz: answer
    }
    cout << out;
    return 0;
}
